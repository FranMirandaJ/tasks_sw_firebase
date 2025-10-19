const bcrypt = require('bcryptjs');
const { ConnectionError } = require('../utils/errors');
const { db } = require("./firebase");

const usersCollection = db.collection('users');

const findById = async (id) => {
    try {
        const querySnapshot = await usersCollection.where('id', '==', id).get();

        if (querySnapshot.empty) return null;

        const userDoc = querySnapshot.docs[0];

        return userDoc.data();
    } catch (error) {
        console.error("Error al buscar el usuario:", error);
        throw new ConnectionError('Error de conexión con la base de datos.');

    }
};

const findByUsername = async (username) => {
    try {
        const querySnapshot = await usersCollection.where('username', '==', username).get();

        if (querySnapshot.empty) return null;

        const userDoc = querySnapshot.docs[0];

        return userDoc.data();

    } catch (error) {
        console.error("Error al buscar el usuario:", error);
        throw new ConnectionError('Error de conexión con la base de datos.');
    }
};

const createUser = async ({ username, password }) => {

    try {
        const existingUser = await findByUsername(username);

        if (existingUser) return null;
        const hashedPass = await bcrypt.hash(password, 10);
        const newUser = {
            username,
            password: hashedPass
        };
        const docRef = await usersCollection.add(newUser);
        return { id: docRef.id, username: newUser.username };
    } catch (error) {
        console.error("Error al crear el usuario:", error);
        throw new ConnectionError('Error de conexión con la base de datos.');
    }
};

module.exports = { findById, findByUsername, createUser };