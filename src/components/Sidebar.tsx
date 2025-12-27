import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Wrench, Monitor, Calendar, Users, Settings, LogOut } from 'lucide-react';
import { cn } from '../utils/cn';

const NAV_ITEMS = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Maintenance', path: '/maintenance', icon: Wrench },
    { label: 'Equipment', path: '/equipment', icon: Monitor },
    { label: 'Calendar', path: '/calendar', icon: Calendar },
    { label: 'Teams', path: '/teams', icon: Users },
];

export const Sidebar: React.FC = () => {
    const { user, logout } = useAuth();

    if (!user) return null;

    return (
        <aside className="w-72 bg-white/80 backdrop-blur-md border-r border-gray-100 h-screen flex flex-col fixed left-0 top-0 shadow-soft z-50">
            {/* Logo Area */}
            <div className="p-8 pb-6">
                <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-xl shadow-lg shadow-primary-500/30 flex items-center justify-center">
                        <Wrench size={20} className="stroke-2" />
                    </div>
                    <div>
                        <h1 className="font-bold text-xl text-gray-900 tracking-tight leading-none">GearGuard</h1>
                        <p className="text-xs font-medium text-gray-400 mt-1">Asset Management</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-4 space-y-1.5 overflow-y-auto">
                <div className="px-4 pb-2">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Main Menu</p>
                </div>
                {NAV_ITEMS.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            cn(
                                "flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 group relative overflow-hidden",
                                isActive
                                    ? "bg-primary-50/50 text-primary-700 shadow-sm md:shadow-none"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                            )
                        }
                    >
                        {({ isActive }) => (
                            <>
                                {isActive && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-primary-600 rounded-r-full" />
                                )}
                                <item.icon
                                    size={20}
                                    className={cn("transition-colors", isActive ? "text-primary-600" : "text-gray-400 group-hover:text-gray-600")}
                                />
                                <span>{item.label}</span>
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* User / Settings Profile */}
            <div className="p-4 m-4 bg-gray-50 rounded-2xl border border-gray-100">
                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        cn(
                            "flex items-center gap-3 px-2 py-2 w-full text-sm font-medium transition-colors",
                            isActive ? "text-primary-700 bg-primary-100/50 rounded-xl" : "text-gray-600 hover:text-gray-900"
                        )
                    }
                >
                    <Settings size={18} />
                    <span>Settings</span>
                </NavLink>
                <div className="my-2 border-t border-gray-200" />
                <div className="flex items-center gap-3 px-2 py-1">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white text-xs font-bold shadow-md shadow-accent-500/20 overflow-hidden">
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user.role}</p>
                    </div>
                    <button onClick={logout} className="text-gray-400 hover:text-red-500 transition-colors" title="Logout">
                        <LogOut size={16} />
                    </button>
                </div>
            </div>
        </aside>
    );
};
