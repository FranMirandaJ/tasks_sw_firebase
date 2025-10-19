const admin = require("firebase-admin");
require("dotenv").config();

const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

if (!serviceAccountJson) {
    console.error("FIREBASE_SERVICE_ACCOUNT_KEY environment variable is not set.");
    process.exit(1);
}

const serviceAccount = JSON.parse(serviceAccountJson);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

module.exports = {admin, db};