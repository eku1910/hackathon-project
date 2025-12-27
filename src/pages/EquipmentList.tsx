import React, { useState } from 'react';
import { useGearGuard } from '../context/GearGuardContext';
import { EquipmentCard } from '../components/EquipmentCard';
import { Search, Plus, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Department, Equipment } from '../types';

export const EquipmentList: React.FC = () => {
    const { equipments } = useGearGuard();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterDept, setFilterDept] = useState<Department | 'All'>('All');

    const filteredEquipment = equipments.filter((eq: Equipment) => {
        const matchesSearch = eq.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            eq.serialNumber.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDept = filterDept === 'All' || eq.department === filterDept;
        return matchesSearch && matchesDept;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Equipment</h1>
                    <p className="text-gray-500">Manage company assets and machinery</p>
                </div>
                <Link to="/equipment/new" className="btn btn-primary flex items-center gap-2">
                    <Plus size={20} />
                    Add Equipment
                </Link>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search equipment..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        value={searchTerm}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Filter size={20} className="text-gray-400" />
                    <select
                        className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        value={filterDept}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFilterDept(e.target.value as any)}
                    >
                        <option value="All">All Departments</option>
                        <option value="Production">Production</option>
                        <option value="IT">IT</option>
                        <option value="Logistics">Logistics</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEquipment.map((eq: Equipment) => (
                    <EquipmentCard key={eq.id} equipment={eq} />
                ))}

                {filteredEquipment.length === 0 && (
                    <div className="col-span-full text-center py-12 text-gray-500">
                        No equipment found matching your criteria.
                    </div>
                )}
            </div>
        </div>
    );
};
