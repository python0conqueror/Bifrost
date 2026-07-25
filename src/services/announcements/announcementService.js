import { announcementMockData } from '../../mockData/announcementData';

export const announcementService = {
  async getAnnouncements(department = 'All') {
    await new Promise((r) => setTimeout(r, 200));
    if (department === 'All') return announcementMockData.announcements;
    return announcementMockData.announcements.filter((a) => a.department === department);
  },
};

export const notificationService = {
  async getNotifications() {
    return [
      { id: 1, title: 'Class Moved', message: 'CS301 algorithms in Room 204.', unread: true },
      { id: 2, title: 'HVAC Alert', message: 'Maintenance in Block D.', unread: true },
    ];
  },
};
