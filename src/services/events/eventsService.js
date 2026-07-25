import { eventMockData } from '../../mockData/eventData';

export const eventsService = {
  async getEvents(category = 'All') {
    await new Promise((r) => setTimeout(r, 200));
    if (category === 'All') return eventMockData.events;
    return eventMockData.events.filter((e) => e.category === category);
  },

  async rsvpEvent(eventId) {
    await new Promise((r) => setTimeout(r, 300));
    const ev = eventMockData.events.find((e) => e.id === eventId);
    if (ev) ev.rsvps += 1;
    return { success: true, message: `RSVP registered for ${ev?.title}` };
  },
};
