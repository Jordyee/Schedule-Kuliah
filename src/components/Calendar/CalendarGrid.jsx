import {
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    addDays,
    format,
    isSameMonth,
    isSameDay,
    addMonths,
    subMonths,
} from 'date-fns';
import DateCell from './DateCell';

/**
 * Calendar Grid Component
 * Displays a monthly calendar view for 2026
 */
const CalendarGrid = ({ currentDate, schedules, onDateClick, onMonthChange }) => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const dateFormat = 'yyyy-MM';
    const rows = [];
    let days = [];
    let day = startDate;

    // Generate calendar grid
    while (day <= endDate) {
        for (let i = 0; i < 7; i++) {
            const formattedDate = format(day, 'yyyy-MM-dd');
            const daySchedules = schedules.filter((s) => s.date === formattedDate);

            days.push(
                <DateCell
                    key={day.toString()}
                    date={day}
                    isCurrentMonth={isSameMonth(day, monthStart)}
                    isToday={isSameDay(day, new Date())}
                    schedules={daySchedules}
                    onClick={() => onDateClick(formattedDate, daySchedules)}
                />
            );
            day = addDays(day, 1);
        }
        rows.push(
            <div key={day.toString()} className="grid grid-cols-7 gap-1">
                {days}
            </div>
        );
        days = [];
    }

    const handlePrevMonth = () => {
        onMonthChange(subMonths(currentDate, 1));
    };

    const handleNextMonth = () => {
        onMonthChange(addMonths(currentDate, 1));
    };

    return (
        <div className="bg-white rounded-lg shadow-lg p-6">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                    {format(currentDate, 'MMMM yyyy')}
                </h2>
                <div className="flex gap-2">
                    <button
                        onClick={handlePrevMonth}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Previous month"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 19l-7-7 7-7"
                            />
                        </svg>
                    </button>
                    <button
                        onClick={handleNextMonth}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Next month"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                            />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div
                        key={day}
                        className="text-center text-sm font-semibold text-gray-600 py-2"
                    >
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar Grid */}
            <div className="space-y-1">{rows}</div>
        </div>
    );
};

export default CalendarGrid;
