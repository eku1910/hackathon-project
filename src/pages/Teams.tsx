import React, { useState } from 'react';
import { useGearGuard } from '../context/GearGuardContext';
import { Users, Mail, Plus, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Teams: React.FC = () => {
    const { teams, addTeam, addMemberToTeam } = useGearGuard();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
    const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);
    const [newTeamName, setNewTeamName] = useState('');
    const [newMemberName, setNewMemberName] = useState('');

    const handleCreateTeam = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTeamName.trim()) return;

        addTeam({
            id: `team-${Date.now()}`,
            name: newTeamName,
            members: []
        });
        setNewTeamName('');
        setIsModalOpen(false);
    };

    const handleAddMember = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMemberName.trim() || !selectedTeamId) return;

        addMemberToTeam(selectedTeamId, newMemberName);
        setNewMemberName('');
        setIsMemberModalOpen(false);
        setSelectedTeamId(null);
    };

    const openAddMemberModal = (teamId: string) => {
        setSelectedTeamId(teamId);
        setIsMemberModalOpen(true);
    };

    return (
        <div className="space-y-8 animate-fade-in relative pb-10">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Teams</h1>
                    <p className="text-gray-500 mt-1">Manage workforce and assignments.</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="btn btn-primary flex items-center gap-2">
                    <Plus size={20} /> Add Team
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teams.map((team) => (
                    <div key={team.id} className="card p-6 border-transparent hover:shadow-lg transition-all duration-300">
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center text-primary-700">
                                    <Users size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">{team.name}</h3>
                                    <p className="text-sm text-gray-500">{team.members.length} Members</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Team Members</p>
                                <button
                                    onClick={() => openAddMemberModal(team.id)}
                                    className="text-primary-600 text-xs font-bold hover:underline flex items-center gap-1"
                                >
                                    <Plus size={12} /> Add Member
                                </button>
                            </div>

                            <div className="space-y-3 min-h-[60px]">
                                {team.members.length === 0 ? (
                                    <p className="text-sm text-gray-400 italic">No members assigned yet.</p>
                                ) : (
                                    team.members.map((member) => (
                                        <div key={member.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors group cursor-pointer">
                                            <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden ring-2 ring-white shadow-sm">
                                                <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-semibold text-gray-900">{member.name}</p>
                                                <p className="text-xs text-gray-400">Technician</p>
                                            </div>
                                            <button className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-white rounded-md text-gray-400 hover:text-primary-600 transition-all shadow-sm">
                                                <Mail size={14} />
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-gray-100 flex gap-2">
                            <Link to="/calendar" className="flex-1 btn bg-gray-50 text-gray-600 hover:bg-gray-100 text-sm py-2 text-center">View Schedule</Link>
                            <button className="flex-1 btn btn-secondary text-sm py-2">Manage</button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Create Team Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
                    <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl scale-100 animate-slide-up">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-gray-900">Create New Team</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleCreateTeam}>
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Team Name</label>
                                <input
                                    autoFocus
                                    type="text"
                                    className="input-field w-full"
                                    placeholder="e.g. Specialists"
                                    value={newTeamName}
                                    onChange={(e) => setNewTeamName(e.target.value)}
                                />
                            </div>
                            <div className="flex justify-end gap-3">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="btn bg-gray-100 text-gray-700 hover:bg-gray-200">Cancel</button>
                                <button type="submit" className="btn btn-primary" disabled={!newTeamName.trim()}>Create Team</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Add Member Modal */}
            {isMemberModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
                    <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl scale-100 animate-slide-up">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-gray-900">Add Team Member</h2>
                            <button onClick={() => setIsMemberModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleAddMember}>
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Member Name</label>
                                <input
                                    autoFocus
                                    type="text"
                                    className="input-field w-full"
                                    placeholder="e.g. Jane Doe"
                                    value={newMemberName}
                                    onChange={(e) => setNewMemberName(e.target.value)}
                                />
                            </div>
                            <div className="flex justify-end gap-3">
                                <button type="button" onClick={() => setIsMemberModalOpen(false)} className="btn bg-gray-100 text-gray-700 hover:bg-gray-200">Cancel</button>
                                <button type="submit" className="btn btn-primary" disabled={!newMemberName.trim()}>Add Member</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
