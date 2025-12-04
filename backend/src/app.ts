import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes';
import kanbanRoutes from './routes/kanban.routes';
import userRoutes from './routes/user.routes';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/kanban', kanbanRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
    res.send('API is running');
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

export default app;
