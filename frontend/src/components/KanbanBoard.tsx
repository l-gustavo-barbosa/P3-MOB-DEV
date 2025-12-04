import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import axios from 'axios';

interface Card {
    id: string;
    title: string;
    description?: string;
    order: number;
    columnId: string;
}

interface Column {
    id: string;
    title: string;
    order: number;
    cards: Card[];
}

const KanbanBoard: React.FC = () => {
    const [columns, setColumns] = useState<Column[]>([]);

    useEffect(() => {
        fetchBoard();
    }, []);

    const fetchBoard = async () => {
        try {
            const response = await axios.get('http://localhost:3000/api/kanban/board');
            setColumns(response.data);
        } catch (error) {
            console.error('Failed to fetch board', error);
        }
    };

    const onDragEnd = async (result: any) => {
        const { destination, source, draggableId } = result;

        if (!destination) return;

        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) {
            return;
        }

        // Optimistic update
        const startColumn = columns.find((col) => col.id === source.droppableId);
        const finishColumn = columns.find((col) => col.id === destination.droppableId);

        if (!startColumn || !finishColumn) return;

        if (startColumn === finishColumn) {
            const newCards = Array.from(startColumn.cards);
            const [movedCard] = newCards.splice(source.index, 1);
            newCards.splice(destination.index, 0, movedCard);

            const newColumn = { ...startColumn, cards: newCards };
            setColumns(columns.map((col) => (col.id === newColumn.id ? newColumn : col)));

            // Call backend to update order (simplified, usually need to update all affected cards)
            await axios.put(`http://localhost:3000/api/kanban/cards/${draggableId}/move`, {
                targetColumnId: startColumn.id,
                newOrder: destination.index,
            });
        } else {
            const startCards = Array.from(startColumn.cards);
            const [movedCard] = startCards.splice(source.index, 1);
            const finishCards = Array.from(finishColumn.cards);
            finishCards.splice(destination.index, 0, movedCard);

            const newStart = { ...startColumn, cards: startCards };
            const newFinish = { ...finishColumn, cards: finishCards };

            setColumns(
                columns.map((col) => {
                    if (col.id === newStart.id) return newStart;
                    if (col.id === newFinish.id) return newFinish;
                    return col;
                })
            );

            await axios.put(`http://localhost:3000/api/kanban/cards/${draggableId}/move`, {
                targetColumnId: finishColumn.id,
                newOrder: destination.index,
            });
        }
    };

    const addCard = async (columnId: string) => {
        const title = prompt("Card Title:");
        if (!title) return;
        try {
            // Get max order
            const column = columns.find(c => c.id === columnId);
            const order = column ? column.cards.length : 0;
            await axios.post('http://localhost:3000/api/kanban/cards', {
                title,
                description: '',
                columnId,
                order
            });
            fetchBoard();
        } catch (e) {
            console.error(e);
        }
    }

    const addColumn = async () => {
        const title = prompt("Column Title:");
        if (!title) return;
        try {
            const order = columns.length;
            await axios.post('http://localhost:3000/api/kanban/columns', {
                title,
                order
            });
            fetchBoard();
        } catch (e) {
            console.error(e);
        }
    }

    return (
        <div>
            <button onClick={addColumn} style={{ marginBottom: '1rem', width: 'auto' }}>Add Column</button>
            <DragDropContext onDragEnd={onDragEnd}>
                <div className="kanban-board">
                    {columns.map((column) => (
                        <Droppable key={column.id} droppableId={column.id}>
                            {(provided) => (
                                <div
                                    className="kanban-column"
                                    ref={provided.innerRef}
                                    {...provided.droppableProps}
                                >
                                    <h3>{column.title}</h3>
                                    {column.cards.map((card, index) => (
                                        <Draggable key={card.id} draggableId={card.id} index={index}>
                                            {(provided) => (
                                                <div
                                                    className="kanban-card"
                                                    ref={provided.innerRef}
                                                    {...provided.draggableProps}
                                                    {...provided.dragHandleProps}
                                                >
                                                    {card.title}
                                                </div>
                                            )}
                                        </Draggable>
                                    ))}
                                    {provided.placeholder}
                                    <button onClick={() => addCard(column.id)} style={{ marginTop: 'auto', background: '#ddd', color: '#333' }}>+ Add Card</button>
                                </div>
                            )}
                        </Droppable>
                    ))}
                </div>
            </DragDropContext>
        </div>
    );
};

export default KanbanBoard;
