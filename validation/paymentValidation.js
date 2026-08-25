const Joi = require("joi");

const validatePayment = (payment) => {
    const schema = Joi.object({
        studentId: Joi.number().integer().optional(),
        fullName: Joi.string().min(3).required(),
        group: Joi.string().required(),
        phone: Joi.string().required(),
        amount: Joi.number().required(),
        status: Joi.string().optional(),
    });

    return schema.validate(payment);
};

module.exports = { validatePayment };