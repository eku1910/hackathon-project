import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { GearGuardProvider } from './context/GearGuardContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { EquipmentList } from './pages/EquipmentList';
import { EquipmentForm } from './pages/EquipmentForm';
import { KanbanBoard } from './pages/KanbanBoard';
import { RequestForm } from './pages/RequestForm';
import { CalendarView } from './pages/CalendarView';
import { Teams } from './pages/Teams';
import { Settings } from './pages/Settings';
import { LoginPage } from './pages/LoginPage';

// Protected Route Component
const ProtectedRoute = () => {
    const { isAuthenticated } = useAuth();
    const location = useLocation();

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return <Outlet />;
};

function App() {
    return (
        <AuthProvider>
            <GearGuardProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/login" element={<LoginPage />} />

                        <Route element={<ProtectedRoute />}>
                            <Route element={<Layout />}>
                                <Route path="/" element={<Dashboard />} />
                                <Route path="equipment" element={<EquipmentList />} />
                                <Route path="equipment/new" element={<EquipmentForm />} />
                                <Route path="equipment/:id" element={<EquipmentForm />} />
                                <Route path="maintenance" element={<KanbanBoard />} />
                                <Route path="maintenance/new" element={<RequestForm />} />
                                <Route path="calendar" element={<CalendarView />} />
                                <Route path="teams" element={<Teams />} />
                                <Route path="settings" element={<Settings />} />
                                <Route path="*" element={<Navigate to="/" replace />} />
                            </Route>
                        </Route>
                    </Routes>
                </BrowserRouter>
            </GearGuardProvider>
        </AuthProvider>
    );
}

export default App;
