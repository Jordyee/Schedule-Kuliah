import { format } from 'date-fns';

/**
 * Date Cell Component
 * Individual cell in the calendar grid
 */
const DateCell = ({ date, isCurrentMonth, isToday, schedules, onClick }) => {
    const dayNumber = format(date, 'd');
    const hasSchedules = schedules.length > 0;

    // Generate color indicators for different schedules
    const getScheduleColors = () => {
        const colors = [
            'bg-blue-500',
            'bg-green-500',
            'bg-purple-500',
            'bg-pink-500',
            'bg-yellow-500',
        ];
        return schedules.slice(0, 3).map((_, index) => colors[index % colors.length]);
    };

    return (
        <div
            onClick={onClick}
            className={`
        min-h-[80px] p-2 border rounded-lg cursor-pointer transition-all hover:shadow-md
        ${isCurrentMonth ? 'bg-white' : 'bg-gray-50'}
        ${isToday ? 'border-blue-500 border-2' : 'border-gray-200'}
        ${hasSchedules ? 'hover:border-blue-400' : 'hover:border-gray-300'}
      `}
        >
            <div className="flex flex-col h-full">
                {/* Day Number */}
                <div
                    className={`
            text-sm font-semibold mb-1
            ${isToday ? 'text-blue-600' : isCurrentMonth ? 'text-gray-900' : 'text-gray-400'}
          `}
                >
                    {dayNumber}
                </div>

                {/* Schedule Indicators */}
                {hasSchedules && (
                    <div className="flex-1 flex flex-col gap-1">
                        {schedules.slice(0, 2).map((schedule, index) => (
                            <div
                                key={schedule.id}
                                className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded truncate"
                                title={`${schedule.subject} - ${schedule.startTime}`}
                            >
                                {schedule.startTime} {schedule.subject}
                            </div>
                        ))}
                        {schedules.length > 2 && (
                            <div className="text-xs text-gray-500 px-2">
                                +{schedules.length - 2} more
                            </div>
                        )}
                    </div>
                )}

                {/* Colored dots indicator */}
                {hasSchedules && (
                    <div className="flex gap-1 mt-1">
                        {getScheduleColors().map((color, index) => (
                            <div key={index} className={`w-2 h-2 rounded-full ${color}`}></div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default DateCell;
