export const ROUTES = {
  PUBLIC: {
    LANDING: '/',
    LOGIN: '/login',
    REGISTER: '/register',
    FORGOT_PASSWORD: '/forgot-password',
    RESET_PASSWORD: '/reset-password',
    VERIFY_EMAIL: '/verify-email',
    UNAUTHORIZED: '/unauthorized',
    SESSION_EXPIRED: '/session-expired',
    NOT_FOUND: '*',
  },
  STUDENT: {
    DASHBOARD: '/student/dashboard',
    DIGITAL_TWIN: '/student/digital-twin',
    MAP: '/student/map',
    NAVIGATION: '/student/navigation',
    AI_ASSISTANT: '/student/ai-assistant',
    BOOKINGS: '/student/bookings',
    LIBRARY: '/student/library',
    BUS: '/student/bus',
    EVENTS: '/student/events',
    COMPLAINTS: '/student/complaints',
    LOST_FOUND: '/student/lost-found',
    CANTEEN: '/student/canteen',
    EMERGENCY: '/student/emergency',
    ANNOUNCEMENTS: '/student/announcements',
    PROFILE: '/student/profile',
    SETTINGS: '/student/settings',
  },
  FACULTY: {
    DASHBOARD: '/faculty/dashboard',
    MAP: '/faculty/map',
    CLASSES: '/faculty/classes',
    STUDENTS: '/faculty/students',
    RESOURCES: '/faculty/resources',
    BOOKINGS: '/faculty/bookings',
    ANNOUNCEMENTS: '/faculty/announcements',
    AI_ASSISTANT: '/faculty/ai-assistant',
    EVENTS: '/faculty/events',
    PROFILE: '/faculty/profile',
    SETTINGS: '/faculty/settings',
  },
  VISITOR: {
    DASHBOARD: '/visitor/dashboard',
    CAMPUS_MAP: '/visitor/campus-map',
    MAP: '/visitor/map',
    NAVIGATION: '/visitor/navigation',
    VISITOR_PASS: '/visitor/visitor-pass',
    EVENTS: '/visitor/events',
    PARKING: '/visitor/parking',
    CAMPUS_GUIDE: '/visitor/campus-guide',
    PROFILE: '/visitor/profile',
    SETTINGS: '/visitor/profile',
  },
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    MAP: '/admin/map',
    ANALYTICS: '/admin/analytics',
    USERS: '/admin/users',
    DEPARTMENTS: '/admin/departments',
    BUILDINGS: '/admin/buildings',
    RESOURCES: '/admin/resources',
    BOOKINGS: '/admin/bookings',
    COMPLAINTS: '/admin/complaints',
    LIBRARY: '/admin/library',
    BUS: '/admin/bus',
    EVENTS: '/admin/events',
    ANNOUNCEMENTS: '/admin/announcements',
    SETTINGS: '/admin/settings',
  },
};

export const getDashboardRoute = (role) => {
  const r = (role || '').toLowerCase();
  switch (r) {
    case 'admin':
      return ROUTES.ADMIN.DASHBOARD;
    case 'faculty':
      return ROUTES.FACULTY.DASHBOARD;
    case 'visitor':
      return ROUTES.VISITOR.DASHBOARD;
    case 'student':
      return ROUTES.STUDENT.DASHBOARD;
    default:
      return ROUTES.PUBLIC.LANDING;
  }
};

export const getProfileRoute = (role) => {
  const r = (role || '').toLowerCase();
  switch (r) {
    case 'admin':
      return ROUTES.ADMIN.SETTINGS;
    case 'faculty':
      return ROUTES.FACULTY.PROFILE;
    case 'visitor':
      return ROUTES.VISITOR.PROFILE;
    case 'student':
      return ROUTES.STUDENT.PROFILE;
    default:
      return ROUTES.PUBLIC.LANDING;
  }
};

export const getSettingsRoute = (role) => {
  const r = (role || '').toLowerCase();
  switch (r) {
    case 'admin':
      return ROUTES.ADMIN.SETTINGS;
    case 'faculty':
      return ROUTES.FACULTY.SETTINGS;
    case 'visitor':
      return ROUTES.VISITOR.PROFILE;
    case 'student':
      return ROUTES.STUDENT.SETTINGS;
    default:
      return ROUTES.PUBLIC.LANDING;
  }
};

export const getMapRoute = (role) => {
  const r = (role || '').toLowerCase();
  switch (r) {
    case 'visitor':
      return ROUTES.VISITOR.CAMPUS_MAP;
    case 'faculty':
      return ROUTES.FACULTY.MAP;
    case 'admin':
      return ROUTES.ADMIN.MAP;
    case 'student':
    default:
      return ROUTES.STUDENT.DIGITAL_TWIN;
  }
};

export const getAIAssistantRoute = (role) => {
  const r = (role || '').toLowerCase();
  switch (r) {
    case 'faculty':
      return ROUTES.FACULTY.AI_ASSISTANT;
    case 'student':
    default:
      return ROUTES.STUDENT.AI_ASSISTANT;
  }
};
