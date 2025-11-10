"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("../lib/prisma"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const getAllUsers = async (user) => {
    if (user.role === 'ADMIN') {
        // Admin sees all users
        return prisma_1.default.user.findMany({
            select: { id: true, name: true, email: true, createdAt: true, updatedAt: true, role: true },
        });
    }
    if (user.role === 'TEAM_LEAD') {
        // Team lead sees all users except admins
        return prisma_1.default.user.findMany({
            where: {
                NOT: { role: 'ADMIN' },
            },
            select: { id: true, name: true, email: true, createdAt: true, updatedAt: true, role: true },
        });
    }
    // Regular user sees only themselves
    return prisma_1.default.user.findMany({
        where: { id: user.id },
        select: { id: true, name: true, email: true, createdAt: true, updatedAt: true, role: true },
    });
};
const getUserById = async (id, currentUser) => {
    const targetId = parseInt(id, 10);
    if (currentUser.role === 'ADMIN' ||
        (currentUser.role === 'TEAM_LEAD' && targetId !== currentUser.id)) {
        // Admins and team leads can view any user except themselves
        return prisma_1.default.user.findUnique({
            where: { id: targetId },
            select: { id: true, name: true, email: true, role: true },
        });
    }
    if (currentUser.id === targetId) {
        // Regular users can view themselves
        return prisma_1.default.user.findUnique({
            where: { id: targetId },
            select: { id: true, name: true, email: true, role: true },
        });
    }
    throw new Error('Forbidden: Insufficient permissions');
};
const createUser = async ({ name, email, password, role = 'USER', // default role
 }, currentUser) => {
    // Role-based restrictions
    if (currentUser.role === 'USER') {
        throw new Error('Forbidden: Regular users cannot create accounts');
    }
    if (currentUser.role === 'TEAM_LEAD' && role !== 'USER') {
        throw new Error('Forbidden: Team leads can only create USER accounts');
    }
    const passwordHash = await bcryptjs_1.default.hash(password, 10);
    const user = await prisma_1.default.user.create({
        data: {
            name,
            email,
            passwordHash,
            role,
            createdAt: new Date(),
            updatedAt: new Date(),
        },
    });
    return { id: user.id, name: user.name, email: user.email, role: user.role };
};
const updateUser = async (id, data, currentUser) => {
    // Only ADMINs or users updating themselves
    if (currentUser.role !== 'ADMIN' && currentUser.id !== id) {
        throw new Error('Forbidden: Insufficient permissions');
    }
    const updateData = {
        updatedAt: new Date(),
    };
    if (data.name)
        updateData.name = data.name;
    if (data.email)
        updateData.email = data.email;
    if (data.password) {
        updateData.passwordHash = await bcryptjs_1.default.hash(data.password, 10);
    }
    if (currentUser.role === 'ADMIN' && data.role) {
        updateData.role = data.role;
    }
    return prisma_1.default.user.update({
        where: { id },
        data: updateData,
    });
};
const deleteUser = async (id, currentUser) => {
    if (currentUser.role !== 'ADMIN') {
        throw new Error('Forbidden: Only admins can delete users');
    }
    return prisma_1.default.user.delete({
        where: { id },
    });
};
exports.default = { getAllUsers, getUserById, createUser, updateUser, deleteUser };
