const express = require("express");
const router = express.Router();
const paymentController = require("../controller/paymentController");

/**
 * @swagger
 * tags: 
 *   name: Payments
 *   description: Payment management
 */

/**
 * @swagger
 * /api/payments:
 *   post:
 *     tags: [Payments]
 *     summary: Create a new payment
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
 *               group:
 *                 type: string
 *                 example: "ALG-web-101"
 *               phone:
 *                 type: string
 *                 example: "+998901234567"
 *               amount:
 *                 type: integer
 *                 example: 800000
 *               status:
 *                 type: string
 *                 example: "To'langan"
 *     responses:
 *       201:
 *         description: Payment created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/payments", paymentController.createPayment);

/**
 * @swagger
 * /api/payments:
 *   get:
 *     tags: [Payments]
 *     summary: Get All Payments
 *     responses:
 *       200: 
 *         description: List of payments
 *       500:
 *         description: Server error
 */
router.get("/payments", paymentController.GetPayments);

/**
 * @swagger
 * /api/payments/search:
 *   get:
 *     tags: [Payments]
 *     summary: Search payments by student name or phone
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for student name or phone
 *     responses:
 *       200:
 *         description: List of payments matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/payments/search", paymentController.searchPayment);

/**
 * @swagger
 * /api/payments/{id}:
 *   get:
 *     tags: [Payments]
 *     summary: Get payment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Payment ID
 *     responses:
 *       200:
 *         description: Payment details
 *       404:
 *         description: Payment not found
 *       500:
 *         description: Server error
 */
router.get("/payments/:id", paymentController.getPaymentById);

/**
 * @swagger
 * /api/payments/{id}:
 *   put:
 *     tags: [Payments]
 *     summary: Update payment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: 
 *           type: integer
 *         required: true
 *         description: Payment ID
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
 *               group:
 *                 type: string
 *                 example: "ALG-web-101"
 *               phone:
 *                 type: string
 *                 example: "+998901234567"
 *               amount:
 *                 type: integer
 *                 example: 800000
 *               status:
 *                 type: string
 *                 example: "To'langan"
 *     responses:
 *       200:
 *         description: Payment updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Payment not found
 *       500:
 *         description: Server error
 */
router.put("/payments/:id", paymentController.updatePayment);

/**
 * @swagger
 * /api/payments/{id}:
 *   delete:
 *     tags: [Payments]
 *     summary: Delete payment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Payment ID
 *     responses:
 *       200:
 *         description: Payment deleted
 *       404:
 *         description: Payment not found
 *       500:
 *         description: Server error
 */
router.delete("/payments/:id", paymentController.deletePayment);

module.exports = router;