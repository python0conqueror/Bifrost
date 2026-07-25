import { bookingMockData } from '../../mockData/bookingData';

export const bookingService = {
  async getResources(category = 'All') {
    await new Promise((r) => setTimeout(r, 200));
    if (category === 'All') return bookingMockData.resources;
    return bookingMockData.resources.filter((res) => res.category === category);
  },

  async getMyBookings() {
    return bookingMockData.myBookings;
  },

  async createBooking(bookingData) {
    await new Promise((r) => setTimeout(r, 400));
    const newBkg = {
      id: `bkg-${Date.now()}`,
      resourceName: bookingData.resourceName,
      date: bookingData.date,
      timeSlot: bookingData.timeSlot,
      purpose: bookingData.purpose || 'Academic Study',
      status: 'Confirmed',
    };
    bookingMockData.myBookings.unshift(newBkg);
    return newBkg;
  },
};
