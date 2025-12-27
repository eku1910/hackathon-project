import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useGearGuard } from '../context/GearGuardContext';
import { RequestType } from '../types';
import { Save, ArrowLeft } from 'lucide-react';

export const RequestForm: React.FC = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const prefillDate = searchParams.get('date');
    const prefillType = searchParams.get('type') as RequestType;

    const { equipments, teams, addRequest } = useGearGuard();

    const [formData, setFormData] = useState({
        subject: '',
        equipmentId: '',
        teamId: '',
        type: prefillType || 'Corrective',
        priority: 'Medium' as 'Low' | 'Medium' | 'High',
        scheduledDate: prefillDate || '',
        description: '',
    });

    // Auto-Fill Logic
    useEffect(() => {
        if (formData.equipmentId) {
            const selectedEquipment = equipments.find(e => e.id === formData.equipmentId);
            if (selectedEquipment) {
                setFormData(prev => ({
                    ...prev,
                    teamId: selectedEquipment.teamId // Auto-fill Team
                }));
            }
        }
    }, [formData.equipmentId, equipments]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addRequest({
            ...formData,
            scheduledDate: formData.type === 'Preventive' ? formData.scheduledDate : undefined,
        });
        navigate('/maintenance');
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <button onClick={() => navigate('/maintenance')} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
                    <ArrowLeft size={24} />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">New Maintenance Request</h1>
                    <p className="text-gray-500 text-sm">Create a new job ticket</p>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 max-w-2xl mx-auto">
                <form onSubmit={handleSubmit} className="space-y-6">

                    <div className="grid grid-cols-2 gap-4">
                        {/* Type Selection */}
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Request Type</label>
                            <div className="flex gap-4">
                                <label className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors ${formData.type === 'Corrective' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-white border-gray-200 hover:bg-gray-50'}`}>
                                    <input
                                        type="radio"
                                        className="hidden"
                                        checked={formData.type === 'Corrective'}
                                        onChange={() => setFormData({ ...formData, type: 'Corrective' })}
                                    />
                                    <div className={`w-3 h-3 rounded-full bg-red-500`} />
                                    <span className="font-medium">Corrective</span>
                                </label>

                                <label className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors ${formData.type === 'Preventive' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-200 hover:bg-gray-50'}`}>
                                    <input
                                        type="radio"
                                        className="hidden"
                                        checked={formData.type === 'Preventive'}
                                        onChange={() => setFormData({ ...formData, type: 'Preventive' })}
                                    />
                                    <div className={`w-3 h-3 rounded-full bg-blue-500`} />
                                    <span className="font-medium">Preventive</span>
                                </label>
                            </div>
                        </div>

                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                            <input
                                required
                                type="text"
                                placeholder="e.g., Leaking Oil"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                                value={formData.subject}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, subject: e.target.value })}
                            />
                        </div>

                        <div className="col-span-2 md:col-span-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Equipment</label>
                            <select
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                                value={formData.equipmentId}
                                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFormData({ ...formData, equipmentId: e.target.value })}
                            >
                                <option value="">Select Equipment...</option>
                                {equipments.map(eq => (
                                    <option key={eq.id} value={eq.id}>{eq.name} ({eq.serialNumber})</option>
                                ))}
                            </select>
                        </div>

                        <div className="col-span-2 md:col-span-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Team</label>
                            <select
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-gray-50"
                                value={formData.teamId}
                                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFormData({ ...formData, teamId: e.target.value })}
                            >
                                <option value="">(Auto-filled by Equipment)</option>
                                {teams.map(t => (
                                    <option key={t.id} value={t.id}>{t.name}</option>
                                ))}
                            </select>
                        </div>

                        {formData.type === 'Preventive' && (
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Scheduled Date</label>
                                <input
                                    required
                                    type="date"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                                    value={formData.scheduledDate}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, scheduledDate: e.target.value })}
                                />
                            </div>
                        )}

                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                            <select
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                                value={formData.priority as string}
                                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFormData({ ...formData, priority: e.target.value as any })}
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>

                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea
                                rows={3}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                    </div>

                    <div className="flex justify-end pt-4">
                        <button
                            type="submit"
                            className="btn btn-primary flex items-center gap-2"
                        >
                            <Save size={20} />
                            Create Request
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
