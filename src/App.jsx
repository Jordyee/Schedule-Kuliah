import { useState } from 'react';
import { parseISO } from 'date-fns';
import CalendarGrid from './components/Calendar/CalendarGrid';
import Modal from './components/UI/Modal';
import ScheduleModal from './components/Schedule/ScheduleModal';
import ScheduleForm from './components/Schedule/ScheduleForm';
import Toast from './components/UI/Toast';
import LoadingSpinner from './components/UI/LoadingSpinner';
import { useSchedules } from './hooks/useSchedules';
import { useToast } from './hooks/useToast';
import { createSchedule, updateSchedule, deleteSchedule } from './services/api';

function App() {
  // State management
  const { schedules, loading, error, refresh } = useSchedules();
  const { toast, showToast, hideToast } = useToast();

  const [currentDate, setCurrentDate] = useState(new Date('2026-01-01'));
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSchedules, setSelectedSchedules] = useState([]);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle date click in calendar
  const handleDateClick = (date, daySchedules) => {
    setSelectedDate(date);
    setSelectedSchedules(daySchedules);
    setIsViewModalOpen(true);
  };

  // Handle month change
  const handleMonthChange = (newDate) => {
    setCurrentDate(newDate);
  };

  // Open form for creating new schedule
  const handleAddSchedule = () => {
    setEditingSchedule(null);
    setIsViewModalOpen(false);
    setIsFormModalOpen(true);
  };

  // Open form for editing schedule
  const handleEditSchedule = (schedule) => {
    setEditingSchedule(schedule);
    setIsViewModalOpen(false);
    setIsFormModalOpen(true);
  };

  // Handle schedule deletion with confirmation
  const handleDeleteSchedule = async (schedule) => {
    if (!window.confirm(`Are you sure you want to delete "${schedule.subject}"?`)) {
      return;
    }

    try {
      await deleteSchedule(schedule.id);
      showToast('Schedule deleted successfully', 'success');
      await refresh();

      // Update selected schedules
      const updatedSchedules = selectedSchedules.filter((s) => s.id !== schedule.id);
      setSelectedSchedules(updatedSchedules);

      if (updatedSchedules.length === 0) {
        setIsViewModalOpen(false);
      }
    } catch (err) {
      showToast('Failed to delete schedule', 'error');
    }
  };

  // Handle form submission (create or update)
  const handleFormSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      if (editingSchedule) {
        // Update existing schedule
        await updateSchedule(editingSchedule.id, { ...formData, id: editingSchedule.id });
        showToast('Schedule updated successfully', 'success');
      } else {
        // Create new schedule
        await createSchedule(formData);
        showToast('Schedule created successfully', 'success');
      }

      await refresh();
      setIsFormModalOpen(false);
      setEditingSchedule(null);
    } catch (err) {
      showToast('Failed to save schedule', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Close form modal
  const handleFormCancel = () => {
    setIsFormModalOpen(false);
    setEditingSchedule(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                📅 Academic Calendar Scheduler
              </h1>
              <p className="text-gray-600 mt-1">Year 2026</p>
            </div>
            <button
              onClick={handleAddSchedule}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add Schedule
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading && <LoadingSpinner text="Loading schedules..." />}

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md mb-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-red-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">
                  {error}. Make sure json-server is running on port 3000.
                </p>
              </div>
            </div>
          </div>
        )}

        {!loading && !error && (
          <CalendarGrid
            currentDate={currentDate}
            schedules={schedules}
            onDateClick={handleDateClick}
            onMonthChange={handleMonthChange}
          />
        )}
      </main>

      {/* View Schedules Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Schedules"
      >
        <ScheduleModal
          date={selectedDate}
          schedules={selectedSchedules}
          onEdit={handleEditSchedule}
          onDelete={handleDeleteSchedule}
          onClose={() => setIsViewModalOpen(false)}
        />
      </Modal>

      {/* Schedule Form Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={handleFormCancel}
        title={editingSchedule ? 'Edit Schedule' : 'Create New Schedule'}
        size="lg"
      >
        <ScheduleForm
          initialData={editingSchedule}
          allSchedules={schedules}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          isLoading={isSubmitting}
        />
      </Modal>

      {/* Toast Notification */}
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={hideToast} />
      )}
    </div>
  );
}

export default App;
