"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.createUser = exports.getUserById = exports.getAllUsers = void 0;
const userService_1 = __importDefault(require("../services/userService"));
const getAllUsers = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({ error: 'Unauthorized: Missing user context' });
        }
        const currentUser = req.user;
        const users = await userService_1.default.getAllUsers(currentUser);
        res.status(200).json(users);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch users' });
    }
};
exports.getAllUsers = getAllUsers;
const getUserById = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({ error: 'Unauthorized: Missing user context' });
        }
        const currentUser = req.user;
        const user = await userService_1.default.getUserById(req.params.id, currentUser);
        res.status(200).json(user);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        res.status(403).json({ error: message });
    }
};
exports.getUserById = getUserById;
const createUser = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({ error: 'Unauthorized: Missing user context' });
        }
        const currentUser = req.user;
        const user = await userService_1.default.createUser(req.body, currentUser);
        res.status(201).json(user);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        res.status(403).json({ error: message });
    }
};
exports.createUser = createUser;
const updateUser = async (req, res) => {
    const userId = Number(req.params.id);
    try {
        if (!req.user) {
            return res.status(401).json({ error: 'Unauthorized: Missing user context' });
        }
        const currentUser = req.user;
        const user = await userService_1.default.updateUser(userId, req.body, currentUser);
        res.json(user);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        res.status(403).json({ error: message });
    }
};
exports.updateUser = updateUser;
const deleteUser = async (req, res) => {
    const userId = Number(req.params.id);
    try {
        if (!req.user) {
            return res.status(401).json({ error: 'Unauthorized: Missing user context' });
        }
        const currentUser = req.user;
        await userService_1.default.deleteUser(userId, currentUser);
        res.status(204).send();
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        res.status(403).json({ error: message });
    }
};
exports.deleteUser = deleteUser;
