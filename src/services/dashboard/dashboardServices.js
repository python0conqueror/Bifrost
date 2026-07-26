import { facultyMockData } from '../../mockData/facultyData';
import { visitorMockData } from '../../mockData/visitorData';
import { adminMockData } from '../../mockData/adminData';

export const facultyService = {
  async getDashboardData() {
    await new Promise((r) => setTimeout(r, 200));
    return facultyMockData;
  },
};

export const visitorService = {
  async getDashboardData() {
    await new Promise((r) => setTimeout(r, 200));
    return visitorMockData;
  },
};

export const adminService = {
  async getDashboardData() {
    await new Promise((r) => setTimeout(r, 200));
    return adminMockData;
  },
};
