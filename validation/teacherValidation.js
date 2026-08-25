const Joi = require("joi");

const validateTeacher = (teacher) => {
    const schema = Joi.object({
        fullName: Joi.string().min(3).required(),
        phone: Joi.string().required(),
        students: Joi.number().integer().min(0).optional(),
        groups: Joi.number().integer().min(0).optional(),
    });

    return schema.validate(teacher);
}

module.exports = { validateTeacher };