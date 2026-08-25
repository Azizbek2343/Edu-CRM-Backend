const { Group, Teacher } = require("../models");
const { validateGroup } = require("../validation/groupValidation");
const { Op } = require("sequelize");

exports.createGroup = async (req, res) => {
    const { error } = validateGroup(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        // tekshirish: teacherId orqali o'qituvchi mavjudligini tekshiramiz
        const teacher = await Teacher.findByPk(req.body.teacherId);
        if (!teacher) return res.status(400).send("Belgilangan teacherId mavjud emas");

        // mavjud bo'lsa, teacher nomini ham saqlab qo'yamiz (ixtiyoriy)
        const createData = {
            ...req.body,
            teacher: teacher.fullName,
        };

        const group = await Group.create(createData);
        res.status(201).send(group);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getGroups = async (req, res) => {
    try {
        const groups = await Group.findAll();
        res.status(200).send(groups);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getGroupById = async (req, res) => {
    try {
        const group = await Group.findByPk(req.params.id);
        if (!group) return res.status(404).send("Group not found");
        res.status(200).send(group);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateGroup = async (req, res) => {
    const { error } = validateGroup(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    
    try {
        const group = await Group.findByPk(req.params.id);
        if (!group) return res.status(404).send("Group not found");
        
        // agar teacherId berilgan bo'lsa, uning mavjudligini tekshiramiz
        if (req.body.teacherId) {
            const teacher = await Teacher.findByPk(req.body.teacherId);
            if (!teacher) return res.status(400).send("Belgilangan teacherId mavjud emas");
            req.body.teacher = teacher.fullName;
        }

        await group.update(req.body);
        res.status(200).send(group);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteGroup = async (req, res) => {
    try {
        const group = await Group.findByPk(req.params.id);
        if (!group) return res.status(404).send("Group not found");

        const groupData = group.toJSON();

        await group.destroy();
        res.status(200).send(groupData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchGroups = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query) {
            return res.status(400).send("Search query is required");
        }

        const groups = await Group.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { teacher: { [Op.iLike]: `%${query}%` } },
                    { speciality: { [Op.iLike]: `%${query}%` } },
                ],
            },
        });

        res.status(200).send(groups);
    } catch (error) {
        res.status(500).send(error.message);
    }
};