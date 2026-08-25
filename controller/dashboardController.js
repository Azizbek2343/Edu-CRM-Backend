const { Dashboard } = require("../models");
const { validateDashboard } = require("../validation/dashboardValidation");
const { Op } = require("sequelize");

exports.createDashboard = async (req, res) => {
    const { error } = validateDashboard(req.body);
    if(error) return res.status(400).send(error.details[0].message);

    try {
        const dashboard = await Dashboard.create(req.body);
        res.status(201).send(dashboard);
    } catch (error) {
        res.status(500).send(error);
    }
};