# Academic Calendar Scheduler 2026

A modern, responsive React application for managing academic schedules with intelligent conflict detection.

## 🎓 Features

- **📅 Monthly Calendar View** - Navigate through 2026 with visual schedule indicators
- **➕ Add/Edit/Delete Schedules** - Complete CRUD operations with form validation
- **⚠️ Conflict Detection** - Intelligent algorithm prevents time slot overlaps
- **📱 Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **🎨 Modern UI** - Clean interface with Tailwind CSS and toast notifications
- **💾 Real-time Updates** - Data persists with json-server backend

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd Schedule
   ```

2. **Install dependencies** (if not already installed)
   ```bash
   npm install
   ```

3. **Start the backend server** (Terminal 1)
   ```bash
   npm run server
   ```
   This starts json-server on `http://localhost:3000`

4. **Start the development server** (Terminal 2)
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

5. **Open your browser** and navigate to `http://localhost:5173`

## 📖 Usage Guide

### Viewing Schedules
- Click on any date in the calendar to view scheduled classes
- Dates with schedules show colored indicators and preview badges

### Adding a Schedule
1. Click the **"Add Schedule"** button in the header
2. Fill in all required fields:
   - Subject (e.g., "Algoritma & Pemrograman")
   - Lecturer (e.g., "Dr. Ahmad Budiman")
   - Day (select from dropdown)
   - Date (use date picker)
   - Start Time and End Time
   - Room (e.g., "Lab Komputer 1")
   - Description (optional)
3. Click **"Create Schedule"**

> **Note:** If the time slot conflicts with an existing schedule, a red alert will appear showing the conflicting class. You'll need to choose a different time.

### Editing a Schedule
1. Click on a date with schedules
2. Click the **pencil icon** ✏️ next to the schedule you want to edit
3. Modify the fields
4. Click **"Update Schedule"**

### Deleting a Schedule
1. Click on a date with schedules
2. Click the **trash icon** 🗑️ next to the schedule
3. Confirm the deletion in the dialog

## 🏗️ Tech Stack

- **Frontend:** React 19 + Vite 7
- **Styling:** Tailwind CSS 4
- **HTTP Client:** Axios
- **Backend:** json-server (for development)
- **Date Library:** date-fns
- **Language:** JavaScript (ES6+)

## 📁 Project Structure

```
Schedule/
├── src/
│   ├── components/
│   │   ├── Calendar/       # Calendar grid and date cells
│   │   ├── Schedule/       # Form and modal components
│   │   └── UI/             # Reusable UI components
│   ├── hooks/              # Custom React hooks
│   ├── services/           # API layer
│   ├── utils/              # Utility functions (conflict detection)
│   ├── App.jsx             # Main application
│   └── index.css           # Global styles
├── db.json                 # Database (json-server)
├── package.json
└── README.md
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run server` - Start json-server backend
- `npm run lint` - Run ESLint

## ⚙️ Configuration

### Database Schema (`db.json`)

```json
{
  "schedules": [
    {
      "id": "unique-id",
      "subject": "Course Name",
      "lecturer": "Lecturer Name",
      "day": "Monday",
      "date": "2026-01-12",
      "startTime": "08:00",
      "endTime": "10:00",
      "room": "Room Number",
      "description": "Optional description"
    }
  ]
}
```

## 🎯 Conflict Detection

The app uses a sophisticated algorithm to prevent scheduling conflicts:

1. **Same-day filtering** - Only checks schedules on the same date
2. **Time overlap detection** - Uses interval comparison logic
3. **Real-time validation** - Checks before form submission
4. **Clear feedback** - Shows conflicting schedule details

**Overlap Formula:**
```
Conflict exists if: (newStart < existingEnd) AND (newEnd > existingStart)
```

## 🐛 Troubleshooting

### "Failed to fetch schedules" error
- Ensure json-server is running: `npm run server`
- Check that port 3000 is not in use

### Calendar not showing schedules
- Verify `db.json` has data
- Check browser console for errors
- Refresh the page

### Form submission not working
- Check for validation errors (red text below fields)
- Ensure start time is before end time
- Verify no time conflicts exist

## 📝 Development Notes

- The application uses controlled components for forms
- All API calls are handled through the `services/api.js` layer
- Custom hooks (`useSchedules`, `useToast`) manage state
- Conflict detection is in `utils/conflictDetection.js`

## 🔮 Future Enhancements

- Multi-year support
- Export to PDF/iCal
- Search and filter
- Recurring schedules
- Email notifications
- User authentication

## 📄 License

This project is for academic purposes.

## 👨‍💻 Author

Built with React + Vite for Academic Calendar Management 2026

---

**Need help?** Check the [CHANGELOG.md](./CHANGELOG.md) for implementation history or the detailed [walkthrough documentation](../.gemini/antigravity/brain/32698624-2529-4527-ae2d-537726e1aabf/walkthrough.md).
