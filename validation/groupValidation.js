const Joi = require("joi");

const validateGroup = (group) => {
    const schema = Joi.object({
        name: Joi.string().required(),
        students: Joi.number().integer().required(),
        teacherId: Joi.number().integer().required(),
        teacher: Joi.string().optional(),
        speciality: Joi.string().required(),
    });

    return schema.validate(group);
}

module.exports = { validateGroup };