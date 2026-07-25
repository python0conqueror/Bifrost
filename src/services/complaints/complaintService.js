import { complaintMockData } from '../../mockData/complaintData';

export const complaintService = {
  async getTickets(category = 'All', status = 'All') {
    await new Promise((r) => setTimeout(r, 200));
    let res = complaintMockData.tickets;
    if (category !== 'All') res = res.filter((t) => t.category === category);
    if (status !== 'All') res = res.filter((t) => t.status === status);
    return res;
  },

  async createTicket(data) {
    await new Promise((r) => setTimeout(r, 400));
    const newTicket = {
      id: `CMP-${Math.floor(1000 + Math.random() * 9000)}`,
      title: data.title,
      category: data.category || 'General',
      location: data.location || 'Campus Center',
      priority: data.priority || 'Medium',
      status: 'Open',
      date: 'Just now',
      reportedBy: data.reportedBy || 'User',
      description: data.description,
      timeline: [{ time: 'Just now', text: 'Ticket submitted by user' }],
    };
    complaintMockData.tickets.unshift(newTicket);
    return newTicket;
  },
};
