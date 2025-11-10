"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("../lib/prisma"));
const getTasks = async (user) => {
    if (user.role === 'ADMIN') {
        // Admins see all tasks
        return prisma_1.default.task.findMany({
            include: {
                assignedTo: {
                    select: { id: true, name: true, email: true, role: true },
                },
            },
        });
    }
    if (user.role === 'TEAM_LEAD') {
        // Get all users with role USER
        const userRoleUsers = await prisma_1.default.user.findMany({
            where: { role: 'USER' },
            select: { id: true },
        });
        const userIds = userRoleUsers.map(u => u.id);
        return prisma_1.default.task.findMany({
            where: {
                OR: [
                    { assignedToId: user.id }, // tasks assigned to the team lead
                    { assignedToId: { in: userIds } }, // tasks assigned to USERs
                ],
            },
            include: {
                assignedTo: {
                    select: { id: true, name: true, email: true, role: true },
                },
            },
        });
    }
    // Regular users see only tasks assigned to them
    return prisma_1.default.task.findMany({
        where: { assignedToId: user.id },
        include: {
            assignedTo: {
                select: { id: true, name: true, email: true, role: true },
            },
        },
    });
};
const getTaskById = async (id, user) => {
    const task = await prisma_1.default.task.findUnique({
        where: { id },
        include: {
            assignedTo: { select: { id: true, name: true, email: true } },
        },
    });
    if (!task)
        return null;
    if (user.role === 'ADMIN' ||
        (user.role === 'TEAM_LEAD' && (task.createdById === user.id || task.assignedToId === user.id)) ||
        (user.role === 'USER' && task.assignedToId === user.id)) {
        return task;
    }
    throw new Error('Forbidden: Insufficient permissions');
};
const createTask = async (data, user) => {
    if (user.role !== 'ADMIN') {
        throw new Error('Forbidden: Only admins can create tasks');
    }
    return prisma_1.default.task.create({
        data: {
            title: data.title,
            description: data.description,
            status: data.status,
            assignedToId: data.assignedToId,
            createdById: user.id,
        },
    });
};
const updateTask = async (id, data, user) => {
    const task = await prisma_1.default.task.findUnique({ where: { id } });
    if (!task)
        throw new Error('Task not found');
    const canEdit = user.role === 'ADMIN' ||
        (user.role === 'TEAM_LEAD' && (task.createdById === user.id || task.assignedToId === user.id));
    if (!canEdit)
        throw new Error('Forbidden: Insufficient permissions');
    return prisma_1.default.task.update({
        where: { id },
        data: {
            ...data,
            assignedToId: data.assignedToId ? Number(data.assignedToId) : null,
        },
    });
};
const deleteTask = async (id, user) => {
    if (user.role !== 'ADMIN') {
        throw new Error('Forbidden: Only admins can delete tasks');
    }
    return prisma_1.default.task.delete({ where: { id } });
};
exports.default = {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
};
