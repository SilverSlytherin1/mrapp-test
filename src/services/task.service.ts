import { prisma } from '../utils/database';
import { CreateTaskRequest, UpdateTaskRequest } from '../types';

export class TaskService {
  async getAllTasks(userId: string) {
    const tasks = await prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    return tasks;
  }

  async getTaskById(taskId: string, userId: string) {
    const task = await prisma.task.findFirst({
      where: { 
        id: taskId,
        userId 
      }
    });

    if (!task) {
      throw new Error('Task not found');
    }

    return task;
  }

  async createTask(userId: string, data: CreateTaskRequest) {
    const task = await prisma.task.create({
      data: {
        ...data,
        userId
      }
    });

    return task;
  }

  async updateTask(taskId: string, userId: string, data: UpdateTaskRequest) {
    // First check if task exists and belongs to user
    const existingTask = await prisma.task.findFirst({
      where: { 
        id: taskId,
        userId 
      }
    });

    if (!existingTask) {
      throw new Error('Task not found');
    }

    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data
    });

    return updatedTask;
  }

  async deleteTask(taskId: string, userId: string) {
    // First check if task exists and belongs to user
    const existingTask = await prisma.task.findFirst({
      where: { 
        id: taskId,
        userId 
      }
    });

    if (!existingTask) {
      throw new Error('Task not found');
    }

    await prisma.task.delete({
      where: { id: taskId }
    });

    return { message: 'Task deleted successfully' };
  }

  async getTaskStatistics(userId: string) {
    const [totalTasks, completedTasks] = await Promise.all([
      prisma.task.count({ where: { userId } }),
      prisma.task.count({ where: { userId, completed: true } })
    ]);

    return {
      totalTasks,
      completedTasks,
      pendingTasks: totalTasks - completedTasks,
      completionRate: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
    };
  }
}