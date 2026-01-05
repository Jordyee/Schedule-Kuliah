import { useState, useEffect } from 'react';
import { checkTimeConflict, validateSchedule } from '../../utils/conflictDetection';
import ConflictAlert from '../UI/ConflictAlert';

/**
 * Schedule Form Component
 * Handles both create and edit modes
 */
const ScheduleForm = ({
    initialData = null,
    allSchedules = [],
    onSubmit,
    onCancel,
    isLoading = false,
}) => {
    const [formData, setFormData] = useState({
        subject: '',
        lecturer: '',
        day: '',
        date: '',
        startTime: '',
        endTime: '',
        room: '',
        description: '',
    });

    const [errors, setErrors] = useState({});
    const [conflict, setConflict] = useState(null);

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    // Populate form with initial data (for edit mode)
    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        // Clear error for this field when user types
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
        // Clear conflict alert when user changes time
        if (['startTime', 'endTime', 'date'].includes(name)) {
            setConflict(null);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate form
        const validation = validateSchedule(formData);
        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }

        // Check for time conflicts
        const conflictingSchedule = checkTimeConflict(formData, allSchedules);
        if (conflictingSchedule) {
            setConflict(conflictingSchedule);
            return;
        }

        // Submit if no errors and no conflicts
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {/* Conflict Alert */}
            {conflict && (
                <ConflictAlert
                    conflictingSchedule={conflict}
                    onClose={() => setConflict(null)}
                />
            )}

            {/* Subject */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Subject <span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.subject ? 'border-red-500' : 'border-gray-300'
                        }`}
                    placeholder="e.g., Algoritma & Pemrograman"
                />
                {errors.subject && (
                    <p className="text-red-500 text-xs mt-1">{errors.subject}</p>
                )}
            </div>

            {/* Lecturer */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Lecturer <span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    name="lecturer"
                    value={formData.lecturer}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.lecturer ? 'border-red-500' : 'border-gray-300'
                        }`}
                    placeholder="e.g., Dr. Ahmad Budiman"
                />
                {errors.lecturer && (
                    <p className="text-red-500 text-xs mt-1">{errors.lecturer}</p>
                )}
            </div>

            {/* Day and Date */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Day <span className="text-red-500">*</span>
                    </label>
                    <select
                        name="day"
                        value={formData.day}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.day ? 'border-red-500' : 'border-gray-300'
                            }`}
                    >
                        <option value="">Select day</option>
                        {days.map((day) => (
                            <option key={day} value={day}>
                                {day}
                            </option>
                        ))}
                    </select>
                    {errors.day && (
                        <p className="text-red-500 text-xs mt-1">{errors.day}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Date <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.date ? 'border-red-500' : 'border-gray-300'
                            }`}
                    />
                    {errors.date && (
                        <p className="text-red-500 text-xs mt-1">{errors.date}</p>
                    )}
                </div>
            </div>

            {/* Start Time and End Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Start Time <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="time"
                        name="startTime"
                        value={formData.startTime}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.startTime || errors.time ? 'border-red-500' : 'border-gray-300'
                            }`}
                    />
                    {errors.startTime && (
                        <p className="text-red-500 text-xs mt-1">{errors.startTime}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        End Time <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="time"
                        name="endTime"
                        value={formData.endTime}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.endTime || errors.time ? 'border-red-500' : 'border-gray-300'
                            }`}
                    />
                    {errors.endTime && (
                        <p className="text-red-500 text-xs mt-1">{errors.endTime}</p>
                    )}
                </div>
            </div>
            {errors.time && (
                <p className="text-red-500 text-xs -mt-2">{errors.time}</p>
            )}

            {/* Room */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Room <span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    name="room"
                    value={formData.room}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.room ? 'border-red-500' : 'border-gray-300'
                        }`}
                    placeholder="e.g., Lab Komputer 1"
                />
                {errors.room && (
                    <p className="text-red-500 text-xs mt-1">{errors.room}</p>
                )}
            </div>

            {/* Description (Optional) */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description (Optional)
                </label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Additional notes about this class..."
                ></textarea>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {isLoading ? 'Saving...' : initialData ? 'Update Schedule' : 'Create Schedule'}
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    disabled={isLoading}
                    className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors disabled:cursor-not-allowed"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
};

export default ScheduleForm;
