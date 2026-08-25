const { Teacher } = require("../models");
const { validateTeacher } = require("../validation/teacherValidation");
const { Op } = require("sequelize");

exports.createTeacher = async (req, res) => {
    const { error } = validateTeacher(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const teacher = await Teacher.create(req.body);
        res.status(201).send(teacher);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getTeachers = async (req, res) => {
    try {
        const teachers = await Teacher.findAll();
        res.status(200).send(teachers);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getTeacherById = async (req, res) => {
    try {
        const teacher = await Teacher.findByPk(req.params.id);
        if (!teacher) return res.status(404).send("Teacher not found");
        res.status(200).send(teacher);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateTeacher = async (req, res) => {
    const { error } = validateTeacher(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    
    try {
        const teacher = await Teacher.findByPk(req.params.id);
        if (!teacher) return res.status(404).send("Teacher not found");
        
        await teacher.update(req.body);
        res.status(200).send(teacher);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteTeacher = async (req, res) => {
    try {
        const teacher = await Teacher.findByPk(req.params.id);
        if (!teacher) return res.status(404).send("Teacher not found");

        const teacherData = teacher.toJSON();

        await teacher.destroy();
        res.status(200).send(teacherData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchTeachers = async (req, res) => {
    try {
        const query = req.query.query;
        if (!query) {
            return res.status(400).send("Search query is required");
        }

        const teachers = await Teacher.findAll({
            where: {
                [Op.or]: [
                    { fullName: { [Op.iLike]: `%${query}%` } },
                    { phone: { [Op.iLike]: `%${query}%` } },
                ],
            },
        });

        res.status(200).send(teachers);
    } catch (error) {
        res.status(500).send(error.message);
    }
};