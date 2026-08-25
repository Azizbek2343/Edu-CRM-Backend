const express = require("express");
const router = express.Router();
const dashboardController = require("../controller/dashboardController");

/**
 * @swagger
 * tags: 
 *   name: Dashboard
 *   description: Dashboard management
 */

/**
 * @swagger
 * /api/dashboard:
 *   post:
 *     tags: [Dashboard]
 *     summary: Create a new dashboard statistics
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               totalStudents:
 *                 type: integer
 *                 example: 120
 *               totalTeachers:
 *                 type: integer
 *                 example: 15
 *               totalGroups:
 *                 type: integer
 *                 example: 10
 *     responses:
 *       201:
 *         description: Dashboard created successfully
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/dashboard", dashboardController.createDashboard);

module.exports = router;