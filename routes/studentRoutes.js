const express = require("express");
const router = express.Router();
const studentController = require("../controller/studentController");

/**
 * @swagger
 * tags: 
 *   name: Students
 *   description: Student management
 */

/**
 * @swagger
 * /api/students:
 *   post:
 *     tags: [Students]
 *     summary: Create a new student
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: "Anvarov Muxtor"
 *               parentName:
 *                 type: string
 *                 example: "Abdurahmonov Otabek"
 *               parentPhone:
 *                 type: string
 *                 example: "+998901112233"
 *               phone:
 *                 type: string
 *                 example: "+998901234567"
 *               direction:
 *                 type: string
 *                 example: "Frontend"
 *               group:
 *                 type: string
 *                 example: "ALG-web-123"
 *               payment:
 *                 type: integer
 *                 example: 500000
 *     responses:
 *       201:
 *         description: Student created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/students", studentController.createStudent);

/**
 * @swagger
 * /api/students:
 *   get:
 *     tags: [Students]
 *     summary: Get All Students
 *     responses:
 *       200: 
 *         description: List of students
 *       500:
 *         description: Server error
 */
router.get("/students", studentController.getStudents);

/**
 * @swagger
 * /api/students/search:
 *   get:
 *     tags: [Students]
 *     summary: Search students by fullName, phone or group
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for student fullName, phone or group
 *     responses:
 *       200:
 *         description: List of students matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/students/search", studentController.searchStudents);

/**
 * @swagger
 * /api/students/{id}:
 *   get:
 *     tags: [Students]
 *     summary: Get student by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Student ID
 *     responses:
 *       200:
 *         description: Student details
 *       404:
 *         description: Student not found
 *       500:
 *         description: Server error
 */
router.get("/students/:id", studentController.getStudentById);

/**
 * @swagger
 * /api/students/{id}:
 *   put:
 *     tags: [Students]
 *     summary: Update student by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: 
 *           type: integer
 *         required: true
 *         description: Student ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: "Anvarov Muxtor"
 *               parentName:
 *                 type: string
 *                 example: "Abdurahmonov Otabek"
 *               parentPhone:
 *                 type: string
 *                 example: "+998901112233"
 *               phone:
 *                 type: string
 *                 example: "+998901234567"
 *               direction:
 *                 type: string
 *                 example: "Frontend"
 *               group:
 *                 type: string
 *                 example: "ALG-web-123"
 *               payment:
 *                 type: integer
 *                 example: 500000
 *     responses:
 *       200:
 *         description: Student updated
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.put("/students/:id", studentController.updateStudent);

/**
 * @swagger
 * /api/students/{id}:
 *   delete:
 *     tags: [Students]
 *     summary: Delete student by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Student ID
 *     responses:
 *       200:
 *         description: Student deleted
 *       404:
 *         description: Student not found
 *       500:
 *         description: Server error
 */
router.delete("/students/:id", studentController.deleteStudent);

module.exports = router;