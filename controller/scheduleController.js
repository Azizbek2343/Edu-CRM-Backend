const { Schedule } = require("../models");
const { validateSchedule } = require("../validation/scheduleValidation");
const { Op } = require("sequelize");

exports.createSchedule = async (req, res) => {
    const { error } = validateSchedule(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const schedule = await Schedule.create(req.body);
        res.status(201).send(schedule);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getSchedules = async (req, res) => {
    try {
        const schedules = await Schedule.findAll();
        res.status(200).send(schedules);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getScheduleById = async (req, res) => {
    try {
        const schedule = await Schedule.findByPk(req.params.id);
        if (!schedule) return res.status(404).send("Schedule not found");
        res.status(200).send(schedule);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateSchedule = async (req, res) => {
    const { error } = validateSchedule(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    
    try {
        const schedule = await Schedule.findByPk(req.params.id);
        if (!schedule) return res.status(404).send("Schedule not found");
        
        await schedule.update(req.body);
        res.status(200).send(schedule);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteSchedule = async (req, res) => {
    try {
        const schedule = await Schedule.findByPk(req.params.id);
        if (!schedule) return res.status(404).send("Schedule not found");

        const scheduleData = schedule.toJSON();

        await schedule.destroy();
        res.status(200).send(scheduleData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchSchedules = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query) {
            return res.status(400).send("Search query is required");
        }

        const schedules = await Schedule.findAll({
            where: {
                [Op.or]: [
                    { day: { [Op.iLike]: `%${query}%` } },
                    { room: { [Op.iLike]: `%${query}%` } },
                    { groupName: { [Op.iLike]: `%${query}%` } },
                ],
            },
        });

        res.status(200).send(schedules);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};