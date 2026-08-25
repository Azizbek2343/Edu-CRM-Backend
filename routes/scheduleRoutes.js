const express = require("express");
const router = express.Router();
const scheduleController = require("../controller/scheduleController");

/**
 * @swagger
 * tags: 
 *   name: Schedules
 *   description: Schedule and timetable management
 */

/**
 * @swagger
 * /api/schedules:
 *   post:
 *     tags: [Schedules]
 *     summary: Create a new schedule
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               day:
 *                 type: string
 *                 example: "Mon"
 *               time:
 *                 type: string
 *                 example: "09:00"
 *               room:
 *                 type: string
 *                 example: "Room A"
 *               groupName:
 *                 type: string
 *                 example: "ALG-web-101"
 *     responses:
 *       201:
 *         description: Schedule created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/schedules", scheduleController.createSchedule);

/**
 * @swagger
 * /api/schedules:
 *   get:
 *     tags: [Schedules]
 *     summary: Get All Schedules
 *     responses:
 *       200: 
 *         description: List of schedules
 *       500:
 *         description: Server error
 */
router.get("/schedules", scheduleController.getSchedules);

/**
 * @swagger
 * /api/schedules/search:
 *   get:
 *     tags: [Schedules]
 *     summary: Search schedules by day, room, or group name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for schedule details
 *     responses:
 *       200:
 *         description: List of schedules matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/schedules/search", scheduleController.searchSchedules);

/**
 * @swagger
 * /api/schedules/{id}:
 *   get:
 *     tags: [Schedules]
 *     summary: Get schedule by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Schedule ID
 *     responses:
 *       200:
 *         description: Schedule details
 *       404:
 *         description: Schedule not found
 *       500:
 *         description: Server error
 */
router.get("/schedules/:id", scheduleController.getScheduleById);

/**
 * @swagger
 * /api/schedules/{id}:
 *   put:
 *     tags: [Schedules]
 *     summary: Update schedule by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: 
 *           type: integer
 *         required: true
 *         description: Schedule ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               day:
 *                 type: string
 *                 example: "Mon"
 *               time:
 *                 type: string
 *                 example: "09:00"
 *               room:
 *                 type: string
 *                 example: "Room A"
 *               groupName:
 *                 type: string
 *                 example: "ALG-web-101"
 *     responses:
 *       200:
 *         description: Schedule updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Schedule not found
 *       500:
 *         description: Server error
 */
router.put("/schedules/:id", scheduleController.updateSchedule);

/**
 * @swagger
 * /api/schedules/{id}:
 *   delete:
 *     tags: [Schedules]
 *     summary: Delete schedule by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Schedule ID
 *     responses:
 *       200:
 *         description: Schedule deleted
 *       404:
 *         description: Schedule not found
 *       500:
 *         description: Server error
 */
router.delete("/schedules/:id", scheduleController.deleteSchedule);

module.exports = router;