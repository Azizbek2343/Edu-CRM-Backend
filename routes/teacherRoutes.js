const express = require("express");
const router = express.Router();
const teacherController = require("../controller/teacherController");

/**
 * @swagger
 * tags: 
 *   name: Teachers
 *   description: Teacher management
 */

/**
 * @swagger
 * /api/teachers:
 *   post:
 *     tags: [Teachers]
 *     summary: Create a new teacher
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: "Azimov Alisher"
 *               phone:
 *                 type: string
 *                 example: "+998901234567"
 *               students:
 *                 type: integer
 *                 example: 28
 *               groups:
 *                 type: integer
 *                 example: 4
 *     responses:
 *       201:
 *         description: Teacher created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/teachers", teacherController.createTeacher);

/**
 * @swagger
 * /api/teachers:
 *   get:
 *     tags: [Teachers]
 *     summary: Get All Teachers
 *     responses:
 *       200: 
 *         description: List of teachers
 *       500:
 *         description: Server error
 */
router.get("/teachers", teacherController.getTeachers);

/**
 * @swagger
 * /api/teachers/search:
 *   get:
 *     tags: [Teachers]
 *     summary: Search teachers by fullName or phone
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for teacher fullName or phone
 *     responses:
 *       200:
 *         description: List of teachers matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/teachers/search", teacherController.searchTeachers);

/**
 * @swagger
 * /api/teachers/{id}:
 *   get:
 *     tags: [Teachers]
 *     summary: Get teacher by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Teacher ID
 *     responses:
 *       200:
 *         description: Teacher details
 *       404:
 *         description: Teacher not found
 *       500:
 *         description: Server error
 */
router.get("/teachers/:id", teacherController.getTeacherById);

/**
 * @swagger
 * /api/teachers/{id}:
 *   put:
 *     tags: [Teachers]
 *     summary: Update teacher by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: 
 *           type: integer
 *         required: true
 *         description: Teacher ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: "Azimov Alisher"
 *               phone:
 *                 type: string
 *                 example: "+998901234567"
 *               students:
 *                 type: integer
 *                 example: 28
 *               groups:
 *                 type: integer
 *                 example: 4
 *     responses:
 *       200:
 *         description: Teacher updated
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.put("/teachers/:id", teacherController.updateTeacher);

/**
 * @swagger
 * /api/teachers/{id}:
 *   delete:
 *     tags: [Teachers]
 *     summary: Delete teacher by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Teacher ID
 *     responses:
 *       200:
 *         description: Teacher deleted
 *       404:
 *         description: Teacher not found
 *       500:
 *         description: Server error
 */
router.delete("/teachers/:id", teacherController.deleteTeacher);

module.exports = router;