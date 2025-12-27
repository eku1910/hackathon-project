export type Department = 'Production' | 'IT' | 'Logistics' | 'Administration';

export type TeamType = 'Mechanics' | 'Electricians' | 'IT Support';

export type RequestStatus = 'New' | 'In Progress' | 'Repaired' | 'Scrap';

export type RequestType = 'Corrective' | 'Preventive';

export interface User {
    id: string;
    name: string;
    avatar?: string;
}

export interface Team {
    id: string;
    name: TeamType;
    members: User[];
}

export interface Equipment {
    id: string;
    name: string;
    serialNumber: string;
    department: Department;
    location: string;
    image?: string;
    purchaseDate: string;
    warrantyExpiration: string;
    assignedTo?: string; // Employee name
    teamId: string; // The Maintenance Team responsible
    isOperational: boolean;
}

export interface MaintenanceRequest {
    id: string;
    subject: string;
    equipmentId: string;
    teamId: string;
    type: RequestType;
    status: RequestStatus;
    priority: 'Low' | 'Medium' | 'High';
    description?: string;
    scheduledDate?: string; // For Preventive
    createdDate: string;
    completionDate?: string;
    durationHours?: number;
    assignedTechnicianId?: string;
}
