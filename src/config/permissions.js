import { ROLES } from '../theme/roleThemes';

export const PERMISSIONS = {
  MANAGE_USERS: [ROLES.ADMIN],
  MANAGE_BUILDINGS: [ROLES.ADMIN],
  VIEW_ANALYTICS: [ROLES.ADMIN, ROLES.FACULTY],
  CREATE_ANNOUNCEMENT: [ROLES.ADMIN, ROLES.FACULTY],
  BOOK_RESOURCE: [ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT],
  SUBMIT_COMPLAINT: [ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT],
  REQUEST_VISITOR_PASS: [ROLES.VISITOR, ROLES.ADMIN],
};

export const hasPermission = (userRole, permission) => {
  const allowedRoles = PERMISSIONS[permission];
  return allowedRoles ? allowedRoles.includes(userRole) : false;
};
