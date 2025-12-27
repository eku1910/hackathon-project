import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Equipment, MaintenanceRequest, Team, RequestStatus } from '../types';

interface GearGuardContextType {
    equipments: Equipment[];
    teams: Team[];
    requests: MaintenanceRequest[];
    addRequest: (request: Omit<MaintenanceRequest, 'id' | 'createdDate' | 'status'>) => void;
    updateRequestStatus: (id: string, status: RequestStatus) => void;
    updateRequestDuration: (id: string, hours: number) => void;
    addEquipment: (equipment: Equipment) => void;
    addTeam: (team: Team) => void;
    addMemberToTeam: (teamId: string, memberName: string) => void;
    getRequestsByEquipment: (equipmentId: string) => MaintenanceRequest[];
}

const GearGuardContext = createContext<GearGuardContextType | undefined>(undefined);

// SEED DATA
const MOCK_TEAMS: Team[] = [
    {
        id: 'team-1',
        name: 'Mechanics',
        members: [{ id: 'u1', name: 'John Doe', avatar: 'https://i.pravatar.cc/150?u=u1' }, { id: 'u2', name: 'Mike Smith', avatar: 'https://i.pravatar.cc/150?u=u2' }]
    },
    {
        id: 'team-2',
        name: 'IT Support',
        members: [{ id: 'u3', name: 'Sarah Connor', avatar: 'https://i.pravatar.cc/150?u=u3' }]
    },
    {
        id: 'team-3',
        name: 'Electricians',
        members: [{ id: 'u4', name: 'David Spark', avatar: 'https://i.pravatar.cc/150?u=u4' }]
    },
];

const MOCK_EQUIPMENT: Equipment[] = [
    {
        id: 'eq-1',
        name: 'CNC Milling Machine',
        serialNumber: 'CNC-2023-001',
        department: 'Production',
        location: 'Workshop A',
        purchaseDate: '2023-01-15',
        warrantyExpiration: '2026-01-15',
        teamId: 'team-1',
        isOperational: true,
    },
    {
        id: 'eq-2',
        name: 'Dell Precision 5570',
        serialNumber: 'DL-5570-X99',
        department: 'IT',
        location: 'Office 204',
        assignedTo: 'Alice Johnson',
        purchaseDate: '2023-06-10',
        warrantyExpiration: '2026-06-10',
        teamId: 'team-2',
        isOperational: true,
    },
    {
        id: 'eq-3',
        name: 'Industrial Generator',
        serialNumber: 'GEN-5000-V8',
        department: 'Production',
        location: 'Power Plant',
        purchaseDate: '2022-11-20',
        warrantyExpiration: '2025-11-20',
        teamId: 'team-3',
        isOperational: false, // Currently down
    },
];

const MOCK_REQUESTS: MaintenanceRequest[] = [
    {
        id: 'req-1',
        subject: 'Leaking Oil',
        equipmentId: 'eq-1',
        teamId: 'team-1',
        type: 'Corrective',
        status: 'In Progress',
        priority: 'High',
        createdDate: '2023-10-25',
        assignedTechnicianId: 'u1',
        description: 'Found oil puddle under the main extensive gear.',
    },
    {
        id: 'req-2',
        subject: 'Screen Flickering',
        equipmentId: 'eq-2',
        teamId: 'team-2',
        type: 'Corrective',
        status: 'New',
        priority: 'Medium',
        createdDate: '2023-10-26',
        description: 'Screen goes black intermittently.',
    },
    {
        id: 'req-3',
        subject: 'Monthly Inspection',
        equipmentId: 'eq-3',
        teamId: 'team-3',
        type: 'Preventive',
        status: 'New',
        priority: 'Low',
        createdDate: '2023-10-20',
        scheduledDate: '2023-11-01',
    },
];

// ... imports
import { db } from '../services/db';

// ... interface

export const GearGuardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    // Initialize state with default mock data first for instant render, then sync with DB
    const [equipments, setEquipments] = useState<Equipment[]>(MOCK_EQUIPMENT);
    const [teams, setTeams] = useState<Team[]>(MOCK_TEAMS);
    const [requests, setRequests] = useState<MaintenanceRequest[]>(MOCK_REQUESTS);

    // Initial Data Load
    useEffect(() => {
        const loadData = async () => {
            const [eqs, tms, reqs] = await Promise.all([
                db.getEquipments(),
                db.getTeams(),
                db.getRequests()
            ]);

            // Only overwrite if we have persisted data, otherwise save initial mocks
            if (eqs.length > 0) setEquipments(eqs); else eqs.forEach(e => db.addEquipment(e));
            if (tms.length > 0) setTeams(tms); else tms.forEach(t => db.addTeam(t));
            if (reqs.length > 0) setRequests(reqs); else reqs.forEach(r => db.addRequest(r));
        };
        loadData();
    }, []);

    const addRequest = async (requestData: Omit<MaintenanceRequest, 'id' | 'createdDate' | 'status'>) => {
        const newRequest: MaintenanceRequest = {
            ...requestData,
            id: `req-${Date.now()}`,
            createdDate: new Date().toISOString(),
            status: 'New',
        };
        // Optimistic Update
        setRequests(prev => [...prev, newRequest]);
        await db.addRequest(newRequest);
    };

    const updateRequestStatus = async (id: string, status: RequestStatus) => {
        // Optimistic
        const updatedReq = requests.find(r => r.id === id);
        if (updatedReq) {
            const newItem = { ...updatedReq, status };
            setRequests(prev => prev.map(req => req.id === id ? newItem : req));
            await db.updateRequest(newItem);
        }
    };

    const updateRequestDuration = (id: string, hours: number) => {
        setRequests(prev => prev.map(req =>
            req.id === id ? { ...req, durationHours: hours } : req
        ));
    };

    const addEquipment = async (equipmentData: Equipment) => {
        setEquipments(prev => [...prev, equipmentData]);
        await db.addEquipment(equipmentData);
    };

    const addTeam = async (team: Team) => {
        setTeams(prev => [...prev, team]);
        await db.addTeam(team);
    };

    const addMemberToTeam = async (teamId: string, memberName: string) => {
        const team = teams.find(t => t.id === teamId);
        if (team) {
            const newMember = {
                id: `u-${Date.now()}`,
                name: memberName,
                avatar: `https://ui-avatars.com/api/?name=${memberName}&background=random`
            };
            const updatedTeam = { ...team, members: [...team.members, newMember] };

            // Optimistic update
            setTeams(prev => prev.map(t => t.id === teamId ? updatedTeam : t));
            await db.updateTeam(updatedTeam);
        }
    };

    const getRequestsByEquipment = (equipmentId: string) => {
        return requests.filter(req => req.equipmentId === equipmentId);
    };

    return (
        <GearGuardContext.Provider value={{
            equipments,
            teams,
            requests,
            addRequest,
            updateRequestStatus,
            updateRequestDuration,
            addEquipment,
            addTeam,
            addMemberToTeam, // Added
            getRequestsByEquipment
        }}>
            {children}
        </GearGuardContext.Provider>
    );
};

export const useGearGuard = () => {
    const context = useContext(GearGuardContext);
    if (context === undefined) {
        throw new Error('useGearGuard must be used within a GearGuardProvider');
    }
    return context;
};
