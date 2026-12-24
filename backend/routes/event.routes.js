import { Router } from 'express';
import { addEvent, deleteEvent, listEvents } from '../controllers/event.controller.js';

const router = Router();
router.get('/', listEvents);
router.post('/', addEvent);
router.delete('/:id', deleteEvent);

export default router;
