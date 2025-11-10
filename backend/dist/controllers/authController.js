"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const authService_1 = __importDefault(require("../services/authService"));
const register = async (req, res) => {
    const user = await authService_1.default.register(req.body);
    res.status(201).json(user);
};
exports.register = register;
const login = async (req, res) => {
    try {
        const { token, user } = await authService_1.default.login(req.body);
        res.status(200).json({ token, user });
    }
    catch (error) {
        res.status(401).json({ error: 'Invalid credentials' });
    }
};
exports.login = login;
