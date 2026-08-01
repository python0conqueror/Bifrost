import React, { Suspense, lazy } from 'react';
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

import ErrorBoundary from './components/feedback/ErrorBoundary';
import { SkeletonDashboard } from './components/feedback/Skeleton';

import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import ForgotPasswordPage, { ResetPasswordPage } from './pages/Auth/ForgotPasswordPage';
import VerifyEmailPage from './pages/Auth/VerifyEmailPage';
import { UnauthorizedPage, SessionExpiredPage } from './pages/Auth/UnauthorizedPage';

// Public Landing Page
const LandingPage = lazy(() => import('./pages/Public/LandingPage'));

// Lazy Loaded Application Pages
const StudentDashboard = lazy(() => import('./pages/Student/StudentDashboard'));
const FacultyDashboard = lazy(() => import('./pages/Faculty/FacultyDashboard'));
const VisitorDashboard = lazy(() => import('./pages/Visitor/VisitorDashboard'));
const AdminDashboard = lazy(() => import('./pages/Admin/AdminDashboard'));
const AdminAnalyticsPage = lazy(() => import('./pages/Admin/AdminAnalyticsPage'));
const AdminUsersPage = lazy(() => import('./pages/Admin/AdminUsersPage'));
const AdminResourcesPage = lazy(() => import('./pages/Admin/AdminResourcesPage'));
const DigitalTwinPage = lazy(() => import('./pages/DigitalTwin/DigitalTwinPage'));

// Dedicated Navigation & AI Assistant Workspaces
const NavigationPage = lazy(() => import('./pages/Navigation/NavigationPage'));
const AIAssistantPage = lazy(() => import('./pages/AIAssistant/AIAssistantPage'));

// Shared Campus Service Pages
const LibraryPage = lazy(() => import('./pages/Shared/LibraryPage'));
const EventsPage = lazy(() => import('./pages/Shared/EventsPage'));
const BusPage = lazy(() => import('./pages/Shared/BusPage'));
const BookingsPage = lazy(() => import('./pages/Shared/BookingsPage'));
const ComplaintsPage = lazy(() => import('./pages/Shared/ComplaintsPage'));
const AnnouncementsPage = lazy(() => import('./pages/Shared/AnnouncementsPage'));

// Advanced Smart Campus Modules
const CanteenPage = lazy(() => import('./pages/Shared/CanteenPage'));
const LostFoundPage = lazy(() => import('./pages/Shared/LostFoundPage'));
const EmergencyPage = lazy(() => import('./pages/Shared/EmergencyPage'));
const VisitorPassPage = lazy(() => import('./pages/Visitor/VisitorPassPage'));

// Dedicated Profile & Settings Pages
const ProfilePage = lazy(() => import('./pages/Shared/ProfilePage'));
const SettingsPage = lazy(() => import('./pages/Shared/SettingsPage'));

import PlaceholderPage from './pages/PlaceholderPage';
import { ROUTES } from './config/routes';
import { ROLES } from './theme/roleThemes';
import * as Icons from 'lucide-react';

export function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
            <Suspense fallback={<div className="p-8"><SkeletonDashboard /></div>}>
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
                  <Route path={ROUTES.PUBLIC.LANDING} element={<LandingPage />} />
                  <Route path={ROUTES.PUBLIC.UNAUTHORIZED} element={<UnauthorizedPage />} />
                  <Route path={ROUTES.PUBLIC.SESSION_EXPIRED} element={<SessionExpiredPage />} />
                </Route>

                {/* Student Protected Routes */}
                <Route element={<ProtectedRoute allowedRoles={[ROLES.STUDENT]} />}>
                  <Route element={<StudentLayout />}>
                    <Route path={ROUTES.STUDENT.DASHBOARD} element={<StudentDashboard />} />
                    <Route path={ROUTES.STUDENT.DIGITAL_TWIN} element={<DigitalTwinPage />} />
                    <Route path={ROUTES.STUDENT.MAP} element={<DigitalTwinPage />} />
                    <Route path={ROUTES.STUDENT.NAVIGATION} element={<NavigationPage />} />
                    <Route path={ROUTES.STUDENT.AI_ASSISTANT} element={<AIAssistantPage />} />
                    <Route path={ROUTES.STUDENT.BOOKINGS} element={<BookingsPage />} />
                    <Route path={ROUTES.STUDENT.LIBRARY} element={<LibraryPage />} />
                    <Route path={ROUTES.STUDENT.BUS} element={<BusPage />} />
                    <Route path={ROUTES.STUDENT.EVENTS} element={<EventsPage />} />
                    <Route path={ROUTES.STUDENT.COMPLAINTS} element={<ComplaintsPage />} />
                    <Route path={ROUTES.STUDENT.LOST_FOUND} element={<LostFoundPage />} />
                    <Route path={ROUTES.STUDENT.CANTEEN} element={<CanteenPage />} />
                    <Route path={ROUTES.STUDENT.EMERGENCY} element={<EmergencyPage />} />
                    <Route path={ROUTES.STUDENT.ANNOUNCEMENTS} element={<AnnouncementsPage />} />
                    <Route path={ROUTES.STUDENT.PROFILE} element={<ProfilePage />} />
                    <Route path={ROUTES.STUDENT.SETTINGS} element={<SettingsPage />} />
                  </Route>
                </Route>

                {/* Faculty Protected Routes */}
                <Route element={<ProtectedRoute allowedRoles={[ROLES.FACULTY]} />}>
                  <Route element={<FacultyLayout />}>
                    <Route path={ROUTES.FACULTY.DASHBOARD} element={<FacultyDashboard />} />
                    <Route path={ROUTES.FACULTY.MAP} element={<DigitalTwinPage />} />
                    <Route path={ROUTES.FACULTY.CLASSES} element={<BookingsPage />} />
                    <Route path={ROUTES.FACULTY.STUDENTS} element={<PlaceholderPage title="Student Roster & Attendance" description="Class rosters, attendance logs, and academic progress" icon={Icons.Users} />} />
                    <Route path={ROUTES.FACULTY.RESOURCES} element={<LibraryPage />} />
                    <Route path={ROUTES.FACULTY.BOOKINGS} element={<BookingsPage />} />
                    <Route path={ROUTES.FACULTY.ANNOUNCEMENTS} element={<AnnouncementsPage />} />
                    <Route path={ROUTES.FACULTY.AI_ASSISTANT} element={<AIAssistantPage />} />
                    <Route path={ROUTES.FACULTY.EVENTS} element={<EventsPage />} />
                    <Route path={ROUTES.FACULTY.PROFILE} element={<ProfilePage />} />
                    <Route path={ROUTES.FACULTY.SETTINGS} element={<SettingsPage />} />
                  </Route>
                </Route>

                {/* Visitor Protected Routes */}
                <Route element={<ProtectedRoute allowedRoles={[ROLES.VISITOR]} />}>
                  <Route element={<VisitorLayout />}>
                    <Route path={ROUTES.VISITOR.DASHBOARD} element={<VisitorDashboard />} />
                    <Route path={ROUTES.VISITOR.CAMPUS_MAP} element={<DigitalTwinPage />} />
                    <Route path={ROUTES.VISITOR.MAP} element={<DigitalTwinPage />} />
                    <Route path={ROUTES.VISITOR.NAVIGATION} element={<NavigationPage />} />
                    <Route path={ROUTES.VISITOR.VISITOR_PASS} element={<VisitorPassPage />} />
                    <Route path={ROUTES.VISITOR.EVENTS} element={<EventsPage />} />
                    <Route path={ROUTES.VISITOR.PARKING} element={<DigitalTwinPage />} />
                    <Route path={ROUTES.VISITOR.CAMPUS_GUIDE} element={<EmergencyPage />} />
                    <Route path={ROUTES.VISITOR.PROFILE} element={<ProfilePage />} />
                  </Route>
                </Route>

                {/* Admin Protected Routes */}
                <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]} />}>
                  <Route element={<AdminLayout />}>
                    <Route path={ROUTES.ADMIN.DASHBOARD} element={<AdminDashboard />} />
                    <Route path={ROUTES.ADMIN.MAP} element={<DigitalTwinPage />} />
                    <Route path={ROUTES.ADMIN.ANALYTICS} element={<AdminAnalyticsPage />} />
                    <Route path={ROUTES.ADMIN.USERS} element={<AdminUsersPage />} />
                    <Route path={ROUTES.ADMIN.DEPARTMENTS} element={<PlaceholderPage title="Department Directory" description="University faculties, schools, and administrative units" icon={Icons.Building2} />} />
                    <Route path={ROUTES.ADMIN.BUILDINGS} element={<DigitalTwinPage />} />
                    <Route path={ROUTES.ADMIN.RESOURCES} element={<AdminResourcesPage />} />
                    <Route path={ROUTES.ADMIN.BOOKINGS} element={<BookingsPage />} />
                    <Route path={ROUTES.ADMIN.COMPLAINTS} element={<ComplaintsPage />} />
                    <Route path={ROUTES.ADMIN.LIBRARY} element={<LibraryPage />} />
                    <Route path={ROUTES.ADMIN.BUS} element={<BusPage />} />
                    <Route path={ROUTES.ADMIN.EVENTS} element={<EventsPage />} />
                    <Route path={ROUTES.ADMIN.ANNOUNCEMENTS} element={<AnnouncementsPage />} />
                    <Route path={ROUTES.ADMIN.SETTINGS} element={<SettingsPage />} />
                  </Route>
                </Route>

                {/* Fallback */}
                <Route path="*" element={<Navigate to={ROUTES.PUBLIC.LANDING} replace />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
