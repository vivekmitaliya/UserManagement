# UserManagement (React Native)

A simple React Native app that authenticates against **DummyJSON**, then shows a paginated user list with user details and a modal form to **add / edit** users.

## Features

- **Login** (DummyJSON auth)
- **Logout** (clears token and returns to Login)
- **User list** with **infinite scroll pagination**
- **User details** screen
- **Add user** (modal form)
- **Edit user** (modal form)

## Tech stack

- **React Native** `0.82.x` + **TypeScript**
- **React Navigation** (Native Stack)
- **Redux Toolkit** + **redux-persist**
- **Axios**
- **react-native-toast-message**

## API

- **Base URL**: `https://dummyjson.com/`
- Config: `src/config/url.config.tsx`

Endpoints used:
- `POST auth/login`
- `GET users?limit=<n>&skip=<n>`
- `POST users/add`
- `PUT users/<id>`

## Test login credentials

- **Email or username**: `emilys`
- **Password**: `emilyspass`

## Logout

On the **Home** screen, tap **Logout** to clear the stored auth token (`accessToken` becomes an empty string).  
The app will automatically redirect back to `LoginScreen`.

## DummyJSON references (login + users)

- **Auth docs**: [DummyJSON Auth](https://dummyjson.com/docs/auth)
- **Users resource** (browse users / usernames): [DummyJSON Users](https://dummyjson.com/users)

## Project structure (high level)

- `App.tsx`: Providers (Redux, PersistGate, SafeArea, Toast)
- `src/navigation/stackNavigation.tsx`: Stack navigator + auth gate
- `src/screens/Login/`: Login screen
- `src/screens/Home/`: User list + pagination + modal openers
- `src/screens/UserDetails/`: User details screen
- `src/components/UserModal.tsx`: Shared modal form for add/edit user
- `src/config/Axios/`: Axios instance + thunk helpers (`callOnGet`, `callOnPost`, `callOnPut`)

## Setup

Install dependencies:

```sh
npm install
```

## Run the app

Start Metro:

```sh
npm start
```

Android:

```sh
npm run android
```

iOS:

```sh
cd ios && pod install
cd .. && npm run ios
```

## Build a release APK (Android)

From the project root:

```sh
cd android
./gradlew assembleRelease
```

APK output folder:

- `/Users/shine/Desktop/UserManagement/android/app/build/outputs/apk/release/`

Recommended universal APK:

- `/Users/shine/Desktop/UserManagement/android/app/build/outputs/apk/release/app-universal-release.apk`

## Notes

- If you change native dependencies and things behave oddly, do a **full reload** (not fast refresh) and rebuild.
