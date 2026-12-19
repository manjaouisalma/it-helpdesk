import express from 'express';
import { authMiddleware } from "../middleware/authMiddleware.js";
import { authorizeRole } from "../middleware/authorizeRole.js";
import { getMyProfile } from '../controllers/ProfileController.js';
const router=express.Router()
router.use(authMiddleware)

router.get('/MyProfile',getMyProfile)

export default router;