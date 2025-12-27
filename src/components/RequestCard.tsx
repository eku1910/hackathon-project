import React from 'react';
import { MaintenanceRequest, Equipment } from '../types';
import { cn } from '../utils/cn';
import { Draggable, DraggableProvided } from '@hello-pangea/dnd';
import { Clock, User, Wrench } from 'lucide-react';
import { format } from 'date-fns';

interface RequestCardProps {
    request: MaintenanceRequest;
    equipment?: Equipment;
    index: number;
}

export const RequestCard: React.FC<RequestCardProps> = ({ request, equipment, index }) => {
    const priorityConfig = {
        Low: { bg: 'bg-blue-50', text: 'text-blue-700', ring: 'ring-blue-600/20' },
        Medium: { bg: 'bg-amber-50', text: 'text-amber-700', ring: 'ring-amber-600/20' },
        High: { bg: 'bg-rose-50', text: 'text-rose-700', ring: 'ring-rose-600/20' },
    }[request.priority];

    return (
        <Draggable draggableId={request.id} index={index}>
            {(provided: DraggableProvided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={cn(
                        "p-4 rounded-xl border mb-3 transition-all duration-200 group relative",
                        snapshot.isDragging ? "shadow-glow ring-2 ring-primary-500 border-transparent rotate-2 bg-white" : "bg-white border-gray-100 shadow-sm hover:shadow-md hover:border-primary-200"
                    )}
                >
                    <div className="flex justify-between items-start mb-3">
                        <span className={cn("px-2 py-0.5 rounded-md text-xs font-semibold ring-1 ring-inset", priorityConfig.bg, priorityConfig.text, priorityConfig.ring)}>
                            {request.priority}
                        </span>
                        {request.type === 'Preventive' && (
                            <span className="text-[10px] font-bold text-accent-600 bg-accent-50 px-1.5 py-0.5 rounded border border-accent-100 uppercase tracking-wider">Prev</span>
                        )}
                    </div>

                    <h4 className="font-bold text-gray-900 mb-1.5 leading-snug group-hover:text-primary-700 transition-colors">{request.subject}</h4>

                    <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3 font-medium">
                        <Wrench size={12} className="text-gray-400" />
                        <span className="truncate">{equipment?.name || 'Unknown Asset'}</span>
                    </div>

                    <div className="flex items-center justify-between mt-3 text-xs text-gray-400 border-t border-gray-50 pt-3">
                        <div className="flex items-center gap-1.5 bg-gray-50 px-2 py-1 rounded-md">
                            <Clock size={12} />
                            <span>{format(new Date(request.createdDate), 'MMM d')}</span>
                        </div>

                        {request.assignedTechnicianId && (
                            <div className="flex items-center -space-x-1">
                                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-[8px] text-white font-bold ring-2 ring-white">
                                    <User size={10} />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </Draggable>
    );
};
