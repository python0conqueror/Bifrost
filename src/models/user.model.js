export const createUserModel = (data = {}) => ({
  id: data.id || '',
  name: data.name || '',
  email: data.email || '',
  role: data.role || 'student',
  avatar: data.avatar || null,
  department: data.department || '',
  phone: data.phone || '',
  createdAt: data.createdAt || new Date().toISOString(),
});
