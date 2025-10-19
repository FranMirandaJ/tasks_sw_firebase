const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/user.model');
const { ConnectionError } = require('../utils/errors');

const JWT_SECRET = process.env.JWT_SECRET || "1234";

const register = async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required." });
    }

    const created = await User.createUser({ username, password });

    if (!created) {
        return res.status(409).json({ message: "Username already exists." })
    }

    res.status(201).json(created);

}

const login = async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required." });
    }
    try {
        const user = await User.findByUsername(username);
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials." });
        }
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({ message: "Invalid credentials." });
        }
        const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '1h' });
        res.status(200).json({ token: token });
    } catch (error) {
        if (error instanceof ConnectionError) {
            return res.status(500).json({ message: error.message });
        }
        console.error("Error during login:", error);
        return res.status(500).json({ message: "Error interno del servidor" });
    }

};

module.exports = { login, register };