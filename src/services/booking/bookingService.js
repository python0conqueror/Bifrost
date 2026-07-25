export const bookingService = {
  async getBookings() {
    return [];
  },
  async createBooking(bookingData) {
    return { id: 'b-' + Date.now(), ...bookingData };
  },
};
