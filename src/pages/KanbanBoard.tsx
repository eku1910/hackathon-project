import React, { useMemo } from 'react';
import { DragDropContext, Droppable, DropResult } from '@hello-pangea/dnd';
import { useGearGuard } from '../context/GearGuardContext';
import { RequestCard } from '../components/RequestCard';
import { RequestStatus, MaintenanceRequest } from '../types';
import { useSearchParams, Link } from 'react-router-dom';
import { Plus, FilterX } from 'lucide-react';

const COLUMNS: { id: RequestStatus; title: string }[] = [
    { id: 'New', title: 'New Requests' },
    { id: 'In Progress', title: 'In Progress' },
    { id: 'Repaired', title: 'Repaired' },
    { id: 'Scrap', title: 'Scrap' },
];

export const KanbanBoard: React.FC = () => {
    const { requests, equipments, updateRequestStatus } = useGearGuard();
    const [searchParams, setSearchParams] = useSearchParams();
    const equipmentIdFilter = searchParams.get('equipmentId');

    const filteredRequests = useMemo(() => {
        if (!equipmentIdFilter) return requests;
        return requests.filter((r: MaintenanceRequest) => r.equipmentId === equipmentIdFilter);
    }, [requests, equipmentIdFilter]);

    const onDragEnd = (result: DropResult) => {
        const { destination, source, draggableId } = result;

        if (!destination) return;

        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) {
            return;
        }

        const newStatus = destination.droppableId as RequestStatus;
        updateRequestStatus(draggableId, newStatus);

        if (newStatus === 'Scrap') {
            // Logic for scrap could go here (alert or toast)
            // console.log("Item moved to scrap, equipment should be flagged");
        }
    };

    const getEquipment = (id: string) => equipments.find(e => e.id === id);

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Maintenance Board</h1>
                    {equipmentIdFilter ? (
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm text-gray-500">Filtered by: </span>
                            <span className="text-sm font-semibold bg-primary-50 text-primary-700 px-2 py-0.5 rounded">
                                {getEquipment(equipmentIdFilter || '')?.name || 'Unknown Equipment'}
                            </span>
                            <button
                                onClick={() => setSearchParams({})}
                                className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1"
                            >
                                <FilterX size={12} /> Clear
                            </button>
                        </div>
                    ) : (
                        <p className="text-gray-500">Track and manage repair jobs</p>
                    )}
                </div>
                <Link to="/maintenance/new" className="btn btn-primary flex items-center gap-2">
                    <Plus size={20} />
                    Create Request
                </Link>
            </div>

            <DragDropContext onDragEnd={onDragEnd}>
                <div className="flex gap-6 h-full overflow-x-auto pb-4">
                    {COLUMNS.map((column) => (
                        <div key={column.id} className="flex-shrink-0 w-80 flex flex-col bg-gray-100 rounded-xl p-4">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-gray-700">{column.title}</h3>
                                <span className="bg-gray-200 text-gray-600 text-xs font-bold px-2 py-1 rounded-full">
                                    {filteredRequests.filter((r: MaintenanceRequest) => r.status === column.id).length}
                                </span>
                            </div>

                            <Droppable droppableId={column.id}>
                                {(provided: any) => (
                                    <div
                                        ref={provided.innerRef}
                                        {...provided.droppableProps}
                                        className="flex-1 overflow-y-auto min-h-[100px]"
                                    >
                                        {filteredRequests
                                            .filter((r: MaintenanceRequest) => r.status === column.id)
                                            .map((request: MaintenanceRequest, index: number) => (
                                                <RequestCard
                                                    key={request.id}
                                                    request={request}
                                                    index={index}
                                                    equipment={getEquipment(request.equipmentId)}
                                                />
                                            ))}
                                        {provided.placeholder}
                                    </div>
                                )}
                            </Droppable>
                        </div>
                    ))}
                </div>
            </DragDropContext>
        </div>
    );
};
