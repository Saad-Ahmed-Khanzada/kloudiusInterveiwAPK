# User Authentication App (React Native CLI + TypeScript)

Take-home assignment: Login + Signup + Home using React Context API, React Navigation, and persistent auth state.

Hi, I’m Saad Ahmed Khanzada — I’m excited to join your company, and this project is built according to your requirements (with a few production-style enhancements).

## Features

- `AuthContext` (Context API): `login`, `signup`, `logout`, `user`, `isAuthenticated`, and `status`
- Persistent authentication: session and users stored in `AsyncStorage`
- Token handling (extra):
  - Access token + refresh token stored in session
  - Access token expiry + automatic refresh on app start and when app becomes active
  - Auto logout when refresh token expires
- Form validation + error states:
  - Signup: missing fields, invalid email, password length < 6
  - Login: invalid email/password format, incorrect credentials
- Password visibility toggle (eye icon)
- Signup does not auto-login (shows success modal + “Go to Login”)
- Splash / onboarding screen (full-screen with loader) on app start and briefly after login
- Light/Dark mode (system + manual toggle, persisted)
- UI enhancements (extra):
  - Gradient primary buttons (blue shades)
  - Reusable `CustomButton` component used across the app
  - Centered headers on auth screens
  - Improved Home screen card layout + danger-styled Logout
  - Inline validation clears in real time

## Tech stack

- React Native CLI (no Expo)
- TypeScript
- React Navigation (native stack)
- AsyncStorage
- `react-native-linear-gradient`
- `react-native-vector-icons` (Ionicons)

## Folder structure

```
src/
  components/
    appmodal/ (appmodal.tsx, styles.ts)
    custombutton/ (custombutton.tsx, styles.ts)
    formerror/ (formerror.tsx, styles.ts)
    screenheader/ (screenheader.tsx, styles.ts)
    textfield/ (textfield.tsx, styles.ts)
    themetoggle/ (themetoggle.tsx, styles.ts)
  contexts/
    authcontext.tsx
    themecontext.tsx
  hooks/
    useauth.ts
    usetheme.ts
  navigation/
    rootnavigator.tsx
    types.ts
  screens/
    home/ (index.tsx, styles.ts)
    login/ (index.tsx, styles.ts)
    signup/ (index.tsx, styles.ts)
    splash/ (index.tsx, styles.ts)
  services/
    authService.ts
    storage.ts
  theme/
    colors.ts
  types/
    auth.ts
    react-native-vector-icons.d.ts
  utils/
    token.ts
    validation.ts
```

## Setup

```sh
npm install
```

### iOS

You must install CocoaPods before running the iOS project:

```sh
bundle install
bundle exec pod install --project-directory=ios
```

If you added new native dependencies (e.g. linear gradient / vector icons), rerun the pod install and rebuild the app.

### Icons/Fonts

If Ionicons don’t show up on iOS, ensure `ios/KloudiusAuthApp/Info.plist` contains `UIAppFonts` with `Ionicons.ttf`, then rebuild.

## Run

```sh
# Metro
npm start

# Android
npm run android

# iOS
npm run ios
```

### iOS (simulator, no signing)

If Xcode complains about selecting a Development Team, you can build for the simulator with signing disabled:

```sh
npm start
npm run ios:nosign
```

## Notes

- This app uses a local, AsyncStorage-backed "user registry" and token generator to demonstrate the full auth flow without a backend.
- For a real app, passwords should never be stored in plaintext and token refresh should be handled by a backend.
