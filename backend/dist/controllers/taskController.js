"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTask = exports.updateTask = exports.createTask = exports.getTaskById = exports.getTasks = void 0;
const taskService_1 = __importDefault(require("../services/taskService"));
const getTasks = async (req, res) => {
    if (!req.user) {
        return res.status(401).json({ error: 'Unauthorized: Missing user context' });
    }
    const user = req.user;
    const tasks = await taskService_1.default.getTasks(user);
    res.json(tasks);
};
exports.getTasks = getTasks;
const getTaskById = async (req, res) => {
    const taskId = Number(req.params.id);
    try {
        if (!req.user) {
            return res.status(401).json({ error: 'Unauthorized: Missing user context' });
        }
        const user = req.user;
        const task = await taskService_1.default.getTaskById(taskId, user);
        if (!task)
            return res.status(404).json({ error: 'Task not found' });
        res.json(task);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        res.status(403).json({ error: message });
    }
};
exports.getTaskById = getTaskById;
const createTask = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({ error: 'Unauthorized: Missing user context' });
        }
        const user = req.user;
        const task = await taskService_1.default.createTask(req.body, user);
        res.status(201).json(task);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        res.status(403).json({ error: message });
    }
};
exports.createTask = createTask;
const updateTask = async (req, res) => {
    const taskId = Number(req.params.id);
    try {
        if (!req.user) {
            return res.status(401).json({ error: 'Unauthorized: Missing user context' });
        }
        const user = req.user;
        const task = await taskService_1.default.updateTask(taskId, req.body, user);
        res.json(task);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        res.status(403).json({ error: message });
    }
};
exports.updateTask = updateTask;
const deleteTask = async (req, res) => {
    const taskId = Number(req.params.id);
    try {
        if (!req.user) {
            return res.status(401).json({ error: 'Unauthorized: Missing user context' });
        }
        const user = req.user;
        await taskService_1.default.deleteTask(taskId, user);
        res.status(204).send();
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        res.status(403).json({ error: message });
    }
};
exports.deleteTask = deleteTask;
