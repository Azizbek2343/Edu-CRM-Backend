const db = require("../models");
const User = db.Auth;
const { validateAuth } = require("../validation/authValidation");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "sizning_maxfiy_kalitingiz";

exports.register = async (req, res) => {
    const { error } = validateAuth(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(req.body.password, salt);

        const user = await User.create({
            username: req.body.username,
            password: hashedPassword
        });

        const token = jwt.sign(
            { id: user.id, username: user.username },
            JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(201).send({
            message: "Muvaffaqiyatli ro'yxatdan o'tdingiz",
            token: token
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};