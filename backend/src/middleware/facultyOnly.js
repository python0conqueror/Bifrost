import { authorizeRole } from './authorizeRole.js';

export const facultyOnly = authorizeRole('faculty', 'Faculty', 'admin', 'Admin');
