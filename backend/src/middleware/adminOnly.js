import { authorizeRole } from './authorizeRole.js';

export const adminOnly = authorizeRole('admin', 'Admin');
