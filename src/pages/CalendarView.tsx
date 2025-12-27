import React from 'react';
import { useGearGuard } from '../context/GearGuardContext';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const CalendarView: React.FC = () => {
    const { requests } = useGearGuard();
    const [currentDate, setCurrentDate] = React.useState(new Date());

    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

    const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
    const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));

    const getRequestsForDate = (date: Date) => {
        return requests.filter(req => {
            const reqDate = req.scheduledDate ? new Date(req.scheduledDate) : new Date(req.createdDate);
            return isSameDay(reqDate, date);
        });
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Calendar</h1>
                    <p className="text-gray-500 mt-1">Maintenance schedule and events.</p>
                </div>
                <div className="flex items-center gap-4 bg-white p-1 rounded-xl shadow-sm border border-gray-200">
                    <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><ChevronLeft size={20} /></button>
                    <span className="font-bold text-gray-900 min-w-[140px] text-center">{format(currentDate, 'MMMM yyyy')}</span>
                    <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><ChevronRight size={20} /></button>
                </div>
            </div>

            <div className="flex-1 bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden flex flex-col">
                <div className="grid grid-cols-7 border-b border-gray-100">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider bg-gray-50">
                            {day}
                        </div>
                    ))}
                </div>

                <div className="flex-1 grid grid-cols-7 grid-rows-5">
                    {days.map((day) => {
                        const dayRequests = getRequestsForDate(day);
                        return (
                            <div
                                key={day.toString()}
                                className={`border-b border-r border-gray-50 p-2 min-h-[100px] transition-colors hover:bg-gray-50/50 ${!isSameMonth(day, currentDate) ? 'bg-gray-50/30' : ''}`}
                            >
                                <div className={`text-sm font-medium mb-2 w-7 h-7 flex items-center justify-center rounded-full ${isToday(day) ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' : 'text-gray-700'}`}>
                                    {format(day, 'd')}
                                </div>
                                <div className="space-y-1">
                                    {dayRequests.map(req => (
                                        <div key={req.id} className={`text-[10px] px-1.5 py-1 rounded border truncate flex items-center gap-1 cursor-pointer hover:shadow-sm transition-all
                                            ${req.type === 'Preventive' ? 'bg-blue-50 border-blue-100 text-blue-700' : 'bg-red-50 border-red-100 text-red-700'}
                                        `}>
                                            <div className={`w-1.5 h-1.5 rounded-full ${req.type === 'Preventive' ? 'bg-blue-500' : 'bg-red-500'}`} />
                                            <span className="font-medium truncate">{req.subject}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
