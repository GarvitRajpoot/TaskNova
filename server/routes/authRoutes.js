import express from 'express';
import { register, login, googleLogin } from '../controllers/AuthController.js'; // Adjust path if needed!

const router = express.Router();

router.post('/register', register);

router.post('/login', login);

router.post('/google', googleLogin);

export default router;