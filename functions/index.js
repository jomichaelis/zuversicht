// The Cloud Functions for Firebase SDK to create Cloud Functions and setup triggers.
const functions = require('firebase-functions');

// The Firebase Admin SDK to access the Firebase Realtime Database.
const admin = require('firebase-admin');
admin.initializeApp();

const {
    Storage
} = require('@google-cloud/storage');
const projectId = '1:356398122421:web:661b338ce7ecda61b645fc';
let gcs = new Storage({
    projectId
});
const os = require('os');
const path = require('path');

const sharp = require('sharp');
const fs = require('fs-extra');

const runtimeOpts = {
    memory: '512MB'
};

const uuidv4 = require('uuid/v4');

exports.resizeImage = functions.runWith(runtimeOpts).storage.object().onFinalize(async object => {
    console.log("resizeImage-Function started...")
    const bucket = gcs.bucket(object.bucket);
    const filePath = object.name;
    const fileName = filePath.split('/').pop();
    const file = path.parse(fileName).name;
    const fileExt = path.parse(fileName).ext;
    const bucketDir = path.dirname(filePath);

    const uuid = uuidv4();

    const workingDir = path.join(os.tmpdir(), 'thumbs');
    const tmpFilePath = path.join(workingDir, fileName);

    if (fileName.includes('thumb@') || !object.contentType.includes('image')) {
        console.log('file is already a thumb or no image');
        console.log('exiting function');
        return false;
    }

    // 1. Ensure thumbnail dir exists
    await fs.ensureDir(workingDir);

    // 2. Download Source File
    await bucket.file(filePath).download({
        destination: tmpFilePath
    });

    // 3. Resize the images and define an array of upload promises
    const sizes = [720];

    const uploadPromises = sizes.map(async size => {
        const thumbName = `${file}_thumb@${size}${fileExt}`;
        const thumbPath = path.join(workingDir, thumbName);

        // Resize source image
        await sharp(tmpFilePath)
            .resize({
                width: size
            })
            .toFile(thumbPath);

        // Upload to GCS
        const res = bucket.upload(thumbPath, {
            destination: path.join(bucketDir, thumbName),
            metadata: {
                metadata: {
                    firebaseStorageDownloadTokens: uuid,
                }
            }
        });
        let storagePlaceTempArray = filePath.split('/');
        storagePlaceTempArray.splice(-1);
        let folders = storagePlaceTempArray.join('/');
        let docName = file.substring(0,file.indexOf('_'));
        const downloadURL = ("https://firebasestorage.googleapis.com/v0/b/" + bucket.name + "/o/" + encodeURIComponent(folders + '/' + thumbName) + "?alt=media&token=" + uuid);
        admin.firestore().collection("posts").doc(docName).set({imageLink: {[size]: downloadURL}}, {merge: true});
        return res;
    });

    // 4. Run the upload operations
    await Promise.all(uploadPromises);

    // 5. Cleanup remove the tmp/thumbs from the filesystem
    return fs.remove(workingDir).then(() => {
        return fs.remove(bucketDir);
    });
});