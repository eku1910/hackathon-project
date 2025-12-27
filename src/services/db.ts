import { Equipment, MaintenanceRequest, Team } from '../types';

// Keys for LocalStorage
const STORAGE_KEYS = {
    EQUIPMENT: 'gg_equipments',
    REQUESTS: 'gg_requests',
    TEAMS: 'gg_teams',
    USERS: 'gg_users',
};

// Simulate Async Database Delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

class DatabaseService {
    // Generic Helper to get data
    private getData<T>(key: string, defaultData: T[]): T[] {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultData;
    }

    // Generic Helper to save data
    private saveData<T>(key: string, data: T[]): void {
        localStorage.setItem(key, JSON.stringify(data));
    }

    // --- EQUIPMENT ---
    async getEquipments(): Promise<Equipment[]> {
        await delay(300);
        return this.getData<Equipment>(STORAGE_KEYS.EQUIPMENT, []); // Default will be handled by Context seed if empty
    }

    async addEquipment(equipment: Equipment): Promise<Equipment> {
        await delay(300);
        const list = this.getData<Equipment>(STORAGE_KEYS.EQUIPMENT, []);
        this.saveData(STORAGE_KEYS.EQUIPMENT, [...list, equipment]);
        return equipment;
    }

    // --- REQUESTS ---
    async getRequests(): Promise<MaintenanceRequest[]> {
        await delay(300);
        return this.getData<MaintenanceRequest>(STORAGE_KEYS.REQUESTS, []);
    }

    async addRequest(request: MaintenanceRequest): Promise<MaintenanceRequest> {
        await delay(300);
        const list = this.getData<MaintenanceRequest>(STORAGE_KEYS.REQUESTS, []);
        this.saveData(STORAGE_KEYS.REQUESTS, [...list, request]);
        return request;
    }

    async updateRequest(updatedRequest: MaintenanceRequest): Promise<MaintenanceRequest> {
        await delay(200);
        const list = this.getData<MaintenanceRequest>(STORAGE_KEYS.REQUESTS, []);
        const newList = list.map(r => r.id === updatedRequest.id ? updatedRequest : r);
        this.saveData(STORAGE_KEYS.REQUESTS, newList);
        return updatedRequest;
    }

    // --- TEAMS ---
    async getTeams(): Promise<Team[]> {
        await delay(300);
        return this.getData<Team>(STORAGE_KEYS.TEAMS, []);
    }

    async addTeam(team: Team): Promise<Team> {
        await delay(300);
        const list = this.getData<Team>(STORAGE_KEYS.TEAMS, []);
        this.saveData(STORAGE_KEYS.TEAMS, [...list, team]);
        return team;
    }
    async updateTeam(updatedTeam: Team): Promise<Team> {
        await delay(200);
        const list = this.getData<Team>(STORAGE_KEYS.TEAMS, []);
        const newList = list.map(t => t.id === updatedTeam.id ? updatedTeam : t);
        this.saveData(STORAGE_KEYS.TEAMS, newList);
        return updatedTeam;
    }
}

export const db = new DatabaseService();
