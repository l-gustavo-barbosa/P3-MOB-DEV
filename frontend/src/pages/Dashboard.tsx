import React from 'react';
import KanbanBoard from '../components/KanbanBoard';
import { useAuth } from '../context/AuthContext';

const Dashboard: React.FC = () => {
    const { user, logout } = useAuth();

    return (
        <div>
            <header style={{ background: '#fff', padding: '1rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1>Kanban Simulator</h1>
                <div>
                    <span style={{ marginRight: '1rem' }}>Welcome, {user?.name}</span>
                    <button onClick={logout} style={{ width: 'auto', padding: '0.5rem 1rem' }}>Logout</button>
                </div>
            </header>
            <main className="container">
                <KanbanBoard />
            </main>
        </div>
    );
};

export default Dashboard;
