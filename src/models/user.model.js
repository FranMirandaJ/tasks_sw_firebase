const {randomUUID} = require('node:crypto');
const bcrypt = require('bcryptjs');

let users = [];

const findById = (id) => {

    const userFind = users.find(u => u.id === id) || null;

    if (!userFind) return null ;
    
    return {id:userFind.id, username:userFind.username};
};

const findByUsername = (username) => {
    return users.find(u => u.username === username) || null;
};

const createUser = async({username, password}) => {

    const existing = users.find(u => u.username === username);
    if (existing) return null;

    const hashedPass = await bcrypt.hash(password, 10);

    const user = {
        id: randomUUID(),
        username,
        password: hashedPass
    };
    users.push(user);
    return {id: user.id, username: user.username};
};

module.exports = {findById, findByUsername, createUser};