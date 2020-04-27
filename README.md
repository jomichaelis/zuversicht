# zuversicht

This project is deployed to [zuversicht.web.app / zuversicht.firebaseapp.com](https://zuversicht.web.app/).<br>
The contribution-site is available here: [dev-zuversicht.web.app / dev-zuversicht.firebaseapp.com](https://dev-zuversicht.web.app).

## Project setup
```[zsh]
npm install
```

### Compiles and hot-reloads for development
```
npm run serve | npm run dev
```

### Compiles and minifies for production
```
npm run build
```

### Deploy to zuversicht.web.app
```
firebase deploy --only hosting:vote
```

### Deploy to dev-zuversicht.web.app
```
firebase deploy --only hosting:contribute
```

### Firebase-Tips
```
# list firebase targets
firebase target

# apply firebase target
firebase target:apply hosting [resource] [target]
# eg:
firebase target:apply hosting vote zuversicht
firebase target:apply hosting contribute dev-zuversicht

# remove single firebase resource from target
firebase target:remove hosting zuversicht

# remove all resources from target
firebase target:clear hosting vote
```
