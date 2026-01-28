# Salinaka | E-commerce react app
Simple ecommerce react js app with firebase [typescript].
![Firebase Deploy](https://github.com/jgudo/ecommerce-react/workflows/Firebase%20Deploy/badge.svg)

### [Live demo](https://salinaka-ecommerce.web.app/)

![Salinaka screenshot](https://raw.githubusercontent.com/jgudo/ecommerce-react/master/static/screeny1.png)
![Salinaka screenshot](https://raw.githubusercontent.com/jgudo/ecommerce-react/master/static/screeny2.png)
![Salinaka screenshot](https://raw.githubusercontent.com/jgudo/ecommerce-react/master/static/screeny3.png)
![Salinaka screenshot](https://raw.githubusercontent.com/jgudo/ecommerce-react/master/static/screeny7.png)

## Run Locally
### 1. Install Dependencies
```sh
$ yarn install
```

### 2. Create a new firebase project
Login to your google account and create a new firebase project [here](https://console.firebase.google.com/u/0/)

Create an `.env` file and add the following variables.

```
// SAMPLE CONFIG .env, you should put the actual config details found on your project settings

VITE_FIREBASE_API_KEY=AIzaKJgkjhSdfSgkjhdkKJdkjowf
VITE_FIREBASE_AUTH_DOMAIN=yourauthdomin.firebaseapp.com
VITE_FIREBASE_DB_URL=https://yourdburl.firebaseio.com
VITE_FIREBASE_PROJECT_ID=yourproject-id
VITE_FIREBASE_STORAGE_BUCKET=yourstoragebucket.appspot.com
VITE_FIREBASE_MSG_SENDER_ID=43597918523958
VITE_FIREBASE_APP_ID=234598789798798fg3-034

``` 

After setting up necessary configuration:
- Create a **Database** → **Cloud Firestore** and start in test mode
- Go to **Authentication** → **Get started** → enable **Email/Password** (and optionally **Google**, **Facebook**, **GitHub** if you use social sign-in). Otherwise you’ll get `CONFIGURATION_NOT_FOUND` when signing in.

### 3. Run development server
```sh 
$ yarn dev
```

### 4. (Optional) Seed fake product data
To populate Firestore with fake products so the shop, featured, and recommended pages show data:

1. **Service account key**: Firebase Console → Project Settings → Service accounts → **Generate new private key**. Save the JSON file (e.g. `my-project-firebase-adminsdk.json`).
2. **Set env**:  
   - Add to `.env`:  
     `GOOGLE_APPLICATION_CREDENTIALS=./my-project-firebase-adminsdk.json`  
   - Or set the env var when running:  
     `GOOGLE_APPLICATION_CREDENTIALS=./path/to/key.json yarn seed`
3. **Run**:
```sh
$ yarn seed
```
This writes 8 sample products from `data/seed-products.json` into the `products` collection. Edit that file to add or change fake data.

---

## Build the project
```sh
$ yarn build
```

## How to add products or perform CRUD operations for Admin
1. Navigate to your site to `/signup`
2. Create an account for yourself
3. Go to your firestore collection `users collection` and edit the account you've just created. Change the role from `USER` to `ADMIN`.
4. Reload or sigin again to see the changes. 

**Firebase Admin to be integrated soon**

## Features

* Admin CRUD operations
* Firebase authentication
* Firebase auth provider authentication
* Account creation and edit

