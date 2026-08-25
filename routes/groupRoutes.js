const express = require("express");
const router = express.Router();
const groupController = require("../controller/groupController");

/**
 * @swagger
 * tags: 
 *   name: Groups
 *   description: Group management
 */

/**
 * @swagger
 * /api/groups:
 *   post:
 *     tags: [Groups]
 *     summary: Create a new group
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "ALG-web-101"
 *               students:
 *                 type: integer
 *                 example: 24
 *               teacher:
 *                 type: string
 *                 example: "Turg'unov Hayotbek"
 *               speciality:
 *                 type: string
 *                 example: "Frontend"
 *     responses:
 *       201:
 *         description: Group created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/groups", groupController.createGroup);

/**
 * @swagger
 * /api/groups:
 *   get:
 *     tags: [Groups]
 *     summary: Get All Groups
 *     responses:
 *       200: 
 *         description: List of groups
 *       500:
 *         description: Server error
 */
router.get("/groups", groupController.getGroups);

/**
 * @swagger
 * /api/groups/search:
 *   get:
 *     tags: [Groups]
 *     summary: Search groups by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for group name
 *     responses:
 *       200:
 *         description: List of groups matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/groups/search", groupController.searchGroups);

/**
 * @swagger
 * /api/groups/{id}:
 *   get:
 *     tags: [Groups]
 *     summary: Get group by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Group ID
 *     responses:
 *       200:
 *         description: Group details
 *       404:
 *         description: Group not found
 *       500:
 *         description: Server error
 */
router.get("/groups/:id", groupController.getGroupById);

/**
 * @swagger
 * /api/groups/{id}:
 *   put:
 *     tags: [Groups]
 *     summary: Update group by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: 
 *           type: integer
 *         required: true
 *         description: Group ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "ALG-web-101"
 *               students:
 *                 type: integer
 *                 example: 24
 *               teacher:
 *                 type: string
 *                 example: "Turg'unov Hayotbek"
 *               speciality:
 *                 type: string
 *                 example: "Frontend"
 *     responses:
 *       200:
 *         description: Group updated
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.put("/groups/:id", groupController.updateGroup);

/**
 * @swagger
 * /api/groups/{id}:
 *   delete:
 *     tags: [Groups]
 *     summary: Delete group by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Group ID
 *     responses:
 *       200:
 *         description: Group deleted
 *       404:
 *         description: Group not found
 *       500:
 *         description: Server error
 */
router.delete("/groups/:id", groupController.deleteGroup);

module.exports = router;