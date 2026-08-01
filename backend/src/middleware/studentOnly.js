import { authorizeRole } from './authorizeRole.js';

export const studentOnly = authorizeRole('student', 'Student', 'admin', 'Admin');
