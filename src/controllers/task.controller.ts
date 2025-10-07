import { Request, Response } from 'express';
import { TaskService } from '../services/task.service';
import { createTaskSchema, updateTaskSchema, taskIdSchema } from '../utils/validation';
import { AuthenticatedRequest, ApiResponse, CreateTaskRequest, UpdateTaskRequest } from '../types';

const taskService = new TaskService();

/**
 * @swagger
 * /api/tasks:
 *   get:
 *     summary: Get all tasks for authenticated user
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Tasks retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Task'
 */
export const getTasks = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      } as ApiResponse);
    }

    const tasks = await taskService.getAllTasks(req.user.id);

    res.status(200).json({
      success: true,
      data: tasks
    } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get tasks'
    } as ApiResponse);
  }
};

/**
 * @swagger
 * /api/tasks/{id}:
 *   get:
 *     summary: Get a specific task by ID
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Task'
 *       404:
 *         description: Task not found
 */
export const getTaskById = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      } as ApiResponse);
    }

    const { error } = taskIdSchema.validate({ id: req.params.id });
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID'
      } as ApiResponse);
    }

    const task = await taskService.getTaskById(req.params.id, req.user.id);

    res.status(200).json({
      success: true,
      data: task
    } as ApiResponse);
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message || 'Task not found'
    } as ApiResponse);
  }
};

/**
 * @swagger
 * /api/tasks:
 *   post:
 *     summary: Create a new task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *                 maxLength: 200
 *               description:
 *                 type: string
 *                 maxLength: 1000
 *     responses:
 *       201:
 *         description: Task created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Task'
 */
export const createTask = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      } as ApiResponse);
    }

    const { error, value } = createTaskSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        error: error.details[0].message
      } as ApiResponse);
    }

    const task = await taskService.createTask(req.user.id, value as CreateTaskRequest);

    res.status(201).json({
      success: true,
      data: task,
      message: 'Task created successfully'
    } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to create task'
    } as ApiResponse);
  }
};

/**
 * @swagger
 * /api/tasks/{id}:
 *   put:
 *     summary: Update a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 maxLength: 200
 *               description:
 *                 type: string
 *                 maxLength: 1000
 *               completed:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Task updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Task'
 *       404:
 *         description: Task not found
 */
export const updateTask = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      } as ApiResponse);
    }

    const { error: idError } = taskIdSchema.validate({ id: req.params.id });
    if (idError) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID'
      } as ApiResponse);
    }

    const { error, value } = updateTaskSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        error: error.details[0].message
      } as ApiResponse);
    }

    const task = await taskService.updateTask(
      req.params.id, 
      req.user.id, 
      value as UpdateTaskRequest
    );

    res.status(200).json({
      success: true,
      data: task,
      message: 'Task updated successfully'
    } as ApiResponse);
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message || 'Task not found'
    } as ApiResponse);
  }
};

/**
 * @swagger
 * /api/tasks/{id}:
 *   delete:
 *     summary: Delete a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       404:
 *         description: Task not found
 */
export const deleteTask = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      } as ApiResponse);
    }

    const { error } = taskIdSchema.validate({ id: req.params.id });
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID'
      } as ApiResponse);
    }

    await taskService.deleteTask(req.params.id, req.user.id);

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully'
    } as ApiResponse);
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message || 'Task not found'
    } as ApiResponse);
  }
};

/**
 * @swagger
 * /api/tasks/statistics:
 *   get:
 *     summary: Get task statistics for authenticated user
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     totalTasks:
 *                       type: number
 *                     completedTasks:
 *                       type: number
 *                     pendingTasks:
 *                       type: number
 *                     completionRate:
 *                       type: number
 */
export const getTaskStatistics = async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      } as ApiResponse);
    }

    const statistics = await taskService.getTaskStatistics(req.user.id);

    res.status(200).json({
      success: true,
      data: statistics
    } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get statistics'
    } as ApiResponse);
  }
};