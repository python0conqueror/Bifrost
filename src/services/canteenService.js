import { canteenMockData } from '../mockData/canteenData';

export const canteenService = {
  async getMenu(category = 'All', search = '') {
    await new Promise((r) => setTimeout(r, 100));
    let items = canteenMockData.items;
    if (category !== 'All') {
      items = items.filter((i) => i.category === category);
    }
    if (search) {
      items = items.filter((i) => i.name.toLowerCase().includes(search.toLowerCase()));
    }
    return items;
  },

  async placeOrder(itemId, quantity = 1) {
    await new Promise((r) => setTimeout(r, 200));
    const item = canteenMockData.items.find((i) => i.id === itemId);
    return {
      orderId: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      item: item?.name || 'Canteen Item',
      totalPrice: (item?.price || 100) * quantity,
      estimatedMinutes: 8,
      status: 'Pre-Ordered',
      counter: canteenMockData.liveQueue.pickupCounter,
    };
  },
};
