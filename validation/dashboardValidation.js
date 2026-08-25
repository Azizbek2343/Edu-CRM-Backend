const Joi = require("joi");

const validateDashboard = (dashboard) => {
    const schema = Joi.object({
        totalStudents: Joi.number().integer().min(0).required(),
        totalTeachers: Joi.number().integer().min(0).required(),
        totalGroups: Joi.number().integer().min(0).required(),
    });

    return schema.validate(dashboard);
}

module.exports = { validateDashboard };