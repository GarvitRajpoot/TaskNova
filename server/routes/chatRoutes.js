import express from 'express';
import { getSmartSuggestions } from '../controllers/chatController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, getSmartSuggestions);

export default router;