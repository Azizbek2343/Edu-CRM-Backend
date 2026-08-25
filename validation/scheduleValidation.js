const Joi = require("joi");

const validateSchedule = (data) => {
    const schema = Joi.object({
        day: Joi.string().valid("Mon", "Tue", "Wed", "Thu", "Fri", "Sat").required(),
        time: Joi.string().required(),
        room: Joi.string().required(),
        groupName: Joi.string().optional(),
    });

    return schema.validate(data);
};

module.exports = { validateSchedule };