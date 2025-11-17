import { dashboardController } from '../../controllers/index.ts';
import auth from '../../middlewares/auth.ts';
import validate from '../../middlewares/validate.ts';
import { dashboardValidation } from '../../validations/index.ts';
import express from 'express';

const router = express.Router();

// Dashboard routes - all require authentication but no special permissions
router
    .route('/stats')
    .get(auth(), validate(dashboardValidation.getDashboardStats), dashboardController.getDashboardStats);

router
    .route('/recent')
    .get(auth(), validate(dashboardValidation.getRecentActivity), dashboardController.getRecentActivity);

export default router;

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Dashboard statistics and activity
 */

/**
 * @swagger
 * /api/dashboard/stats:
 *   get:
 *     summary: Get dashboard statistics
 *     description: Get dashboard statistics for the authenticated user including total items, active items, recent activity count, and user score.
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalItems:
 *                   type: integer
 *                   description: Total number of items
 *                   example: 156
 *                 activeItems:
 *                   type: integer
 *                   description: Number of active items
 *                   example: 142
 *                 recentActivity:
 *                   type: integer
 *                   description: Number of recent activities
 *                   example: 23
 *                 userScore:
 *                   type: integer
 *                   description: User's calculated score
 *                   example: 87
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "500":
 *         $ref: '#/components/responses/InternalError'
 */

/**
 * @swagger
 * /api/dashboard/recent:
 *   get:
 *     summary: Get recent activity items
 *     description: Get a list of recent activity items for the dashboard display.
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: Activity ID
 *                     example: "1"
 *                   type:
 *                     type: string
 *                     description: Activity type
 *                     example: "created"
 *                   title:
 *                     type: string
 *                     description: Activity title
 *                     example: "New item added"
 *                   description:
 *                     type: string
 *                     description: Activity description
 *                     example: "Wireless Headphones"
 *                   timestamp:
 *                     type: string
 *                     format: date-time
 *                     description: Activity timestamp
 *                     example: "2025-11-17T10:28:00Z"
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "500":
 *         $ref: '#/components/responses/InternalError'
 */