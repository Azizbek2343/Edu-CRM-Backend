const express = require("express");
const router = express.Router();
const authController = require("../controller/authController");

/**
 * @swagger
 * tags: 
 *   name: Auth
 *   description: Auth management
 */

/**
 * @swagger
 * /api/auth:
 *   post:
 *     tags: [Auth]
 *     summary: Register a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 example: nasritdinovazizbek2343
 *               password:
 *                 type: string
 *                 example: azizbek2343
 *     responses:
 *       201:
 *         description: Auth created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/auth", authController.register);

module.exports = router;