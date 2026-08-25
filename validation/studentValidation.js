const Joi = require("joi");

const validateStudent = (student) => {
    const schema = Joi.object({
        fullName: Joi.string().min(3).required(),
        phone: Joi.string().required(),
        parentName: Joi.string().optional(),
        parentPhone: Joi.string().optional(),
        group: Joi.string().required(),
        direction: Joi.string().optional(),
        payment: Joi.number().integer().min(0).optional(),
    });

    return schema.validate(student);
}

module.exports = { validateStudent };