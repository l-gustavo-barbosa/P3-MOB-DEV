import { Router } from 'express';
import { KanbanController } from '../controllers/KanbanController';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate); // Protect all kanban routes

router.get('/board', KanbanController.getBoard);
router.post('/columns', KanbanController.createColumn);
router.post('/cards', KanbanController.createCard);
router.put('/cards/:id/move', KanbanController.moveCard);
router.delete('/cards/:id', KanbanController.deleteCard);

export default router;
