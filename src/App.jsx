import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';

import LandingLayout from './layouts/LandingLayout';
import StudentLayout from './layouts/StudentLayout';
import FacultyLayout from './layouts/FacultyLayout';
import VisitorLayout from './layouts/VisitorLayout';
import AdminLayout from './layouts/AdminLayout';

import ProtectedRoute from './guards/ProtectedRoute';
import GuestRoute from './guards/GuestRoute';

import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import ForgotPasswordPage, { ResetPasswordPage } from './pages/Auth/ForgotPasswordPage';
import VerifyEmailPage from './pages/Auth/VerifyEmailPage';
import { UnauthorizedPage, SessionExpiredPage } from './pages/Auth/UnauthorizedPage';

import StudentDashboard from './pages/Student/StudentDashboard';
import DigitalTwinPage from './pages/DigitalTwin/DigitalTwinPage';

// Shared Campus Service Engine Pages
import LibraryPage from './pages/Shared/LibraryPage';
import EventsPage from './pages/Shared/EventsPage';
import BusPage from './pages/Shared/BusPage';
import BookingsPage from './pages/Shared/BookingsPage';
import ComplaintsPage from './pages/Shared/ComplaintsPage';
import AnnouncementsPage from './pages/Shared/AnnouncementsPage';

import PlaceholderPage from './pages/PlaceholderPage';
import { ROUTES } from './config/routes';
import { ROLES } from './theme/roleThemes';
import * as Icons from 'lucide-react';

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Guest Only Auth Routes */}
            <Route element={<GuestRoute />}>
              <Route element={<LandingLayout />}>
                <Route path={ROUTES.PUBLIC.LOGIN} element={<LoginPage />} />
                <Route path={ROUTES.PUBLIC.REGISTER} element={<RegisterPage />} />
                <Route path={ROUTES.PUBLIC.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
                <Route path={ROUTES.PUBLIC.RESET_PASSWORD} element={<ResetPasswordPage />} />
                <Route path={ROUTES.PUBLIC.VERIFY_EMAIL} element={<VerifyEmailPage />} />
              </Route>
            </Route>

            {/* Public Utility Views */}
            <Route element={<LandingLayout />}>
              <Route path={ROUTES.PUBLIC.LANDING} element={<LoginPage />} />
              <Route path={ROUTES.PUBLIC.UNAUTHORIZED} element={<UnauthorizedPage />} />
              <Route path={ROUTES.PUBLIC.SESSION_EXPIRED} element={<SessionExpiredPage />} />
            </Route>

            {/* Student Protected Routes */}
            <Route element={<ProtectedRoute allowedRoles={[ROLES.STUDENT]} />}>
              <Route element={<StudentLayout />}>
                <Route path={ROUTES.STUDENT.DASHBOARD} element={<StudentDashboard />} />
                <Route path={ROUTES.STUDENT.DIGITAL_TWIN} element={<DigitalTwinPage />} />
                <Route path={ROUTES.STUDENT.MAP} element={<DigitalTwinPage />} />
                <Route path={ROUTES.STUDENT.NAVIGATION} element={<PlaceholderPage title="Campus Navigation & Wayfinding" description="Turn-by-turn indoor and outdoor campus guidance" icon={Icons.Navigation} />} />
                <Route path={ROUTES.STUDENT.AI_ASSISTANT} element={<PlaceholderPage title="BIFROST AI Assistant" description="Personalized student academic & campus assistant" icon={Icons.Sparkles} />} />
                <Route path={ROUTES.STUDENT.BOOKINGS} element={<BookingsPage />} />
                <Route path={ROUTES.STUDENT.LIBRARY} element={<LibraryPage />} />
                <Route path={ROUTES.STUDENT.BUS} element={<BusPage />} />
                <Route path={ROUTES.STUDENT.EVENTS} element={<EventsPage />} />
                <Route path={ROUTES.STUDENT.COMPLAINTS} element={<ComplaintsPage />} />
                <Route path={ROUTES.STUDENT.LOST_FOUND} element={<PlaceholderPage title="Campus Lost & Found" description="Report and search for misplaced items" icon={Icons.Search} />} />
                <Route path={ROUTES.STUDENT.CANTEEN} element={<PlaceholderPage title="Smart Canteen Pre-Order" description="Browse menus, order food, and check pickup status" icon={Icons.Utensils} />} />
                <Route path={ROUTES.STUDENT.ANNOUNCEMENTS} element={<AnnouncementsPage />} />
                <Route path={ROUTES.STUDENT.PROFILE} element={<PlaceholderPage title="Student Profile" description="Academic record, ID card, and personal info" icon={Icons.User} />} />
                <Route path={ROUTES.STUDENT.SETTINGS} element={<PlaceholderPage title="Account Settings" description="Notification preferences, security, and theme settings" icon={Icons.Settings} />} />
              </Route>
            </Route>

            {/* Faculty Protected Routes */}
            <Route element={<ProtectedRoute allowedRoles={[ROLES.FACULTY]} />}>
              <Route element={<FacultyLayout />}>
                <Route path={ROUTES.FACULTY.DASHBOARD} element={<PlaceholderPage title="Faculty Command Portal" description="Lecture schedules, attendance, and research lab metrics" icon={Icons.LayoutDashboard} />} />
                <Route path={ROUTES.FACULTY.MAP} element={<DigitalTwinPage />} />
                <Route path={ROUTES.FACULTY.CLASSES} element={<PlaceholderPage title="Class Management" description="Course roster, syllabus, and assignment portals" icon={Icons.GraduationCap} />} />
                <Route path={ROUTES.FACULTY.STUDENTS} element={<PlaceholderPage title="Student Directory & Attendance" description="Track student progress and attendance logs" icon={Icons.Users} />} />
                <Route path={ROUTES.FACULTY.RESOURCES} element={<PlaceholderPage title="Academic Resources" description="Lab equipment scheduling and department assets" icon={Icons.FolderKanban} />} />
                <Route path={ROUTES.FACULTY.BOOKINGS} element={<BookingsPage />} />
                <Route path={ROUTES.FACULTY.ANNOUNCEMENTS} element={<AnnouncementsPage />} />
                <Route path={ROUTES.FACULTY.AI_ASSISTANT} element={<PlaceholderPage title="Faculty AI Assistant" description="Automated scheduling, attendance summary, and AI grader" icon={Icons.Sparkles} />} />
                <Route path={ROUTES.FACULTY.EVENTS} element={<EventsPage />} />
                <Route path={ROUTES.FACULTY.PROFILE} element={<PlaceholderPage title="Faculty Profile" description="Department details and research publications" icon={Icons.User} />} />
                <Route path={ROUTES.FACULTY.SETTINGS} element={<PlaceholderPage title="Faculty Preferences" description="Grade permissions and security settings" icon={Icons.Settings} />} />
              </Route>
            </Route>

            {/* Visitor Protected Routes */}
            <Route element={<ProtectedRoute allowedRoles={[ROLES.VISITOR]} />}>
              <Route element={<VisitorLayout />}>
                <Route path={ROUTES.VISITOR.DASHBOARD} element={<PlaceholderPage title="Visitor Welcome Portal" description="Digital pass, parking spot guidance, and campus map" icon={Icons.LayoutDashboard} />} />
                <Route path={ROUTES.VISITOR.CAMPUS_MAP} element={<DigitalTwinPage />} />
                <Route path={ROUTES.VISITOR.MAP} element={<DigitalTwinPage />} />
                <Route path={ROUTES.VISITOR.NAVIGATION} element={<PlaceholderPage title="Visitor Wayfinding" description="Guided walking directions to departments and halls" icon={Icons.Navigation} />} />
                <Route path={ROUTES.VISITOR.VISITOR_PASS} element={<PlaceholderPage title="Digital Visitor Pass" description="QR gate pass and entry approval details" icon={Icons.Ticket} />} />
                <Route path={ROUTES.VISITOR.EVENTS} element={<EventsPage />} />
                <Route path={ROUTES.VISITOR.PARKING} element={<PlaceholderPage title="Smart Parking Availability" description="Real-time open parking slots and navigation" icon={Icons.Car} />} />
                <Route path={ROUTES.VISITOR.CAMPUS_GUIDE} element={<PlaceholderPage title="Campus Information Guide" description="Dining options, restrooms, and emergency contacts" icon={Icons.Compass} />} />
                <Route path={ROUTES.VISITOR.PROFILE} element={<PlaceholderPage title="Visitor Pass Info" description="Guest contact info and active gate pass status" icon={Icons.User} />} />
              </Route>
            </Route>

            {/* Admin Protected Routes */}
            <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]} />}>
              <Route element={<AdminLayout />}>
                <Route path={ROUTES.ADMIN.DASHBOARD} element={<PlaceholderPage title="System Command Center" description="Real-time campus footfall, IoT node health, and security alerts" icon={Icons.LayoutDashboard} />} />
                <Route path={ROUTES.ADMIN.MAP} element={<DigitalTwinPage />} />
                <Route path={ROUTES.ADMIN.ANALYTICS} element={<PlaceholderPage title="Campus System Analytics" description="Energy usage, building occupancy, and resource load" icon={Icons.BarChart3} />} />
                <Route path={ROUTES.ADMIN.USERS} element={<PlaceholderPage title="User & RBAC Management" description="Role permissions, student/faculty accounts, and access logs" icon={Icons.Users} />} />
                <Route path={ROUTES.ADMIN.DEPARTMENTS} element={<PlaceholderPage title="Department Directory" description="University faculties, schools, and administrative units" icon={Icons.Building2} />} />
                <Route path={ROUTES.ADMIN.BUILDINGS} element={<DigitalTwinPage />} />
                <Route path={ROUTES.ADMIN.RESOURCES} element={<PlaceholderPage title="Global Asset Management" description="Hardware inventory, IT infrastructure, and lab devices" icon={Icons.Layers} />} />
                <Route path={ROUTES.ADMIN.BOOKINGS} element={<BookingsPage />} />
                <Route path={ROUTES.ADMIN.COMPLAINTS} element={<ComplaintsPage />} />
                <Route path={ROUTES.ADMIN.LIBRARY} element={<LibraryPage />} />
                <Route path={ROUTES.ADMIN.BUS} element={<BusPage />} />
                <Route path={ROUTES.ADMIN.EVENTS} element={<EventsPage />} />
                <Route path={ROUTES.ADMIN.ANNOUNCEMENTS} element={<AnnouncementsPage />} />
                <Route path={ROUTES.ADMIN.SETTINGS} element={<PlaceholderPage title="System Configuration" description="Database connections, API keys, and security settings" icon={Icons.Settings} />} />
              </Route>
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to={ROUTES.PUBLIC.LOGIN} replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
