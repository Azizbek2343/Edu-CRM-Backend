const Joi = require("joi");

const validateAuth = (auth) => {
    const schema = Joi.object({
        username: Joi.string().required(),
        password: Joi.string().required(),
    });

    return schema.validate(auth);
}

module.exports = { validateAuth };