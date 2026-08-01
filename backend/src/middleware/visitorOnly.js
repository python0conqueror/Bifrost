import { authorizeRole } from './authorizeRole.js';

export const visitorOnly = authorizeRole('visitor', 'Visitor', 'admin', 'Admin');
