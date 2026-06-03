import { validationResult } from 'express-validator';
import User from '../models/User.js';
import { signToken } from '../utils/token.js';

const sendAuth = (res, user) => res.json({ token: signToken(user._id), user: { id: user._id, name: user.name, email: user.email, role: user.role } });

export const register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { name, email, password } = req.body;
    if (await User.findOne({ email })) return res.status(409).json({ message: 'Email already registered' });
    const user = await User.create({ name, email, password });
    sendAuth(res.status(201), user);
  } catch (error) { next(error); }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) return res.status(401).json({ message: 'Invalid email or password' });
    sendAuth(res, user);
  } catch (error) { next(error); }
};

export const me = (req, res) => res.json({ user: req.user });
