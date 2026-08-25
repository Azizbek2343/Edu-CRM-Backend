const { Student, Payment } = require("../models");
const { validateStudent } = require("../validation/studentValidation");
const { Op } = require("sequelize");

exports.createStudent = async (req, res) => {
    const { error } = validateStudent(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const { payment: studentPayment, ...studentData } = req.body;
        const student = await Student.create(studentData);

        const amount = Number(studentPayment ?? studentData.payment ?? 0);

        await Payment.create({
            studentId: student.id,
            fullName: student.fullName,
            group: student.group,
            phone: student.phone,
            amount,
            status: amount > 0 ? "To'langan" : "Qarzdor",
        });

        const createdStudent = await Student.findByPk(student.id, {
            include: [{ model: Payment, as: "payments" }],
        });

        res.status(201).send(createdStudent);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getStudents = async (req, res) => {
    try {
        const students = await Student.findAll({
            include: [{ model: Payment, as: "payments" }],
        });
        res.status(200).send(students);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getStudentById = async (req, res) => {
    try {
        const student = await Student.findByPk(req.params.id, {
            include: [{ model: Payment, as: "payments" }],
        });
        if (!student) return res.status(404).send("Student not found");
        res.status(200).send(student);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateStudent = async (req, res) => {
    const { error } = validateStudent(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    
    try {
        const student = await Student.findByPk(req.params.id);
        if (!student) return res.status(404).send("Student not found");
        
        await student.update(req.body);
        res.status(200).send(student);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByPk(req.params.id);
        if (!student) return res.status(404).send("Student not found");

        const studentData = student.toJSON();

        await student.destroy();
        res.status(200).send(studentData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchStudents = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query) {
            return res.status(400).send("Search query is required");
        }

        const students = await Student.findAll({
            where: {
                [Op.or]: [
                    { fullName: { [Op.iLike]: `%${query}%` } },
                    { phone: { [Op.iLike]: `%${query}%` } },
                    { group: { [Op.iLike]: `%${query}%` } },
                ],
            },
            include: [{ model: Payment, as: "payments" }],
        });

        res.status(200).send(students);
    } catch (error) {
        res.status(500).send(error.message);
    }
};