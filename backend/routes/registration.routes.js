import { Router } from 'express';
import { listRegistrations, registerStudent } from '../controllers/registration.controller.js';

const router = Router();
router.get('/', listRegistrations);
router.post('/', registerStudent);

export default router;
