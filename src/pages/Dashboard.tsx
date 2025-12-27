import React from 'react';
import { useGearGuard } from '../context/GearGuardContext';
import { MaintenanceRequest } from '../types';
import { Monitor, Wrench, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react'; // Added TrendingUp
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const Dashboard: React.FC = () => {
    const { requests, equipments } = useGearGuard();

    const stats = [
        {
            label: 'Total Assets',
            value: equipments.length,
            icon: Monitor,
            gradient: 'from-blue-500 to-blue-600',
            shadow: 'shadow-blue-500/20',
        },
        {
            label: 'Active Jobs',
            value: requests.filter((r: MaintenanceRequest) => r.status !== 'Repaired' && r.status !== 'Scrap').length,
            icon: Wrench,
            gradient: 'from-amber-400 to-amber-500',
            shadow: 'shadow-amber-500/20',
        },
        {
            label: 'Completed',
            value: requests.filter((r: MaintenanceRequest) => r.status === 'Repaired').length,
            icon: CheckCircle,
            gradient: 'from-emerald-500 to-emerald-600',
            shadow: 'shadow-emerald-500/20',
        },
        {
            label: 'Critical',
            value: requests.filter((r: MaintenanceRequest) => r.priority === 'High' && r.status !== 'Repaired').length,
            icon: AlertCircle,
            gradient: 'from-rose-500 to-rose-600',
            shadow: 'shadow-rose-500/20',
        },
    ];

    // Data for Graphs
    const deptData = [
        { name: 'Production', value: equipments.filter(e => e.department === 'Production').length, color: '#F97316' }, // Orange
        { name: 'IT', value: equipments.filter(e => e.department === 'IT').length, color: '#3B82F6' }, // Blue
        { name: 'Logistics', value: equipments.filter(e => e.department === 'Logistics').length, color: '#10B981' }, // Emerald
    ];

    const priorityData = [
        { name: 'Low', requests: requests.filter(r => r.priority === 'Low').length },
        { name: 'Medium', requests: requests.filter(r => r.priority === 'Medium').length },
        { name: 'High', requests: requests.filter(r => r.priority === 'High').length },
    ];

    return (
        <div className="space-y-8 animate-fade-in pb-10">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Overview</h1>
                    <p className="text-gray-500 mt-1">Welcome back, here's what's happening today.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat: any) => (
                    <div key={stat.label} className="card p-6 border-transparent hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.gradient} text-white shadow-lg ${stat.shadow}`}>
                                <stat.icon size={24} />
                            </div>
                            <span className="text-xs font-semibold px-2 py-1 rounded-full bg-gray-50 text-gray-500 group-hover:bg-white transition-colors flex items-center gap-1">
                                <TrendingUp size={12} /> +2.5%
                            </span>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                            <h3 className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Activity Chart */}
                <div className="lg:col-span-2 card p-8 min-h-[400px]">
                    <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <span className="w-1 h-6 bg-primary-600 rounded-full" />
                        Request Priority Breakdown
                    </h2>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={priorityData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} />
                                <Tooltip
                                    cursor={{ fill: '#F3F4F6' }}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                />
                                <Bar dataKey="requests" fill="#6366F1" radius={[8, 8, 0, 0]} barSize={50} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Pie Chart */}
                <div className="card p-8 min-h-[400px]">
                    <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <span className="w-1 h-6 bg-accent-500 rounded-full" />
                        Assets by Department
                    </h2>
                    <div className="h-[250px] relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={deptData}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {deptData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center Text */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="text-center">
                                <p className="text-3xl font-bold text-gray-900">{equipments.length}</p>
                                <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Total</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 space-y-3">
                        {deptData.map((item) => (
                            <div key={item.name} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-gray-600 font-medium">{item.name}</span>
                                </div>
                                <span className="font-bold text-gray-900">{item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
