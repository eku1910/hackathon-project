import React from 'react';
import { Equipment } from '../types';
import { cn } from '../utils/cn';
import { MapPin, Calendar, Activity, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

interface EquipmentCardProps {
    equipment: Equipment;
}

export const EquipmentCard: React.FC<EquipmentCardProps> = ({ equipment }) => {
    return (
        <div className="card p-5 group border-l-4 border-l-transparent hover:border-l-primary-500 hover:-translate-y-1 transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <span className={cn(
                        "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold mb-2 ring-1 ring-inset",
                        equipment.department === 'Production' ? 'bg-orange-50 text-orange-700 ring-orange-600/20' :
                            equipment.department === 'IT' ? 'bg-blue-50 text-blue-700 ring-blue-600/20' :
                                'bg-gray-50 text-gray-700 ring-gray-600/20'
                    )}>
                        {equipment.department}
                    </span>
                    <h3 className="font-bold text-lg text-gray-900 leading-tight group-hover:text-primary-600 transition-colors">{equipment.name}</h3>
                    <p className="text-xs text-gray-500 font-mono mt-1 tracking-wide">{equipment.serialNumber}</p>
                </div>
                <div className="relative">
                    <div className={cn(
                        "w-3 h-3 rounded-full shadow-sm",
                        equipment.isOperational ? 'bg-emerald-500 shadow-emerald-500/50' : 'bg-red-500 shadow-red-500/50'
                    )} />
                    {equipment.isOperational && <div className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-20" />}
                </div>
            </div>

            <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-center gap-2.5">
                    <MapPin size={16} className="text-gray-400" />
                    <span className="font-medium">{equipment.location}</span>
                </div>
                <div className="flex items-center gap-2.5">
                    <Activity size={16} className="text-gray-400" />
                    <span>{equipment.isOperational ? 'Operational' : 'Maintenance Required'}</span>
                </div>
                <div className="flex items-center gap-2.5">
                    <Calendar size={16} className="text-gray-400" />
                    <span className="text-gray-500">Expires: {new Date(equipment.warrantyExpiration).toLocaleDateString()}</span>
                </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                <Link to={`/equipment/${equipment.id}`} className="text-primary-600 hover:text-primary-700 font-semibold text-sm flex items-center gap-1">
                    View Details
                    <ArrowLeft className="rotate-180 w-4 h-4" />
                </Link>
            </div>
        </div>
    );
};
