import { Request, Response } from 'express';
import { KanbanService } from '../services/KanbanService';
import { ColumnRepository, CardRepository } from '../repositories/KanbanRepository';

const columnRepo = new ColumnRepository();
const cardRepo = new CardRepository();
const kanbanService = new KanbanService(columnRepo, cardRepo);

export class KanbanController {
    static async getBoard(req: Request, res: Response) {
        try {
            const board = await kanbanService.getBoard();
            res.json(board);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    static async createColumn(req: Request, res: Response) {
        try {
            const { title, order } = req.body;
            const column = await kanbanService.createColumn(title, order);
            res.status(201).json(column);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    static async createCard(req: Request, res: Response) {
        try {
            const { title, description, columnId, order } = req.body;
            const card = await kanbanService.createCard(title, description, columnId, order);
            res.status(201).json(card);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    static async moveCard(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { targetColumnId, newOrder } = req.body;
            const card = await kanbanService.moveCard(id, targetColumnId, newOrder);
            res.json(card);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    static async deleteCard(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await kanbanService.deleteCard(id);
            res.status(204).send();
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}
