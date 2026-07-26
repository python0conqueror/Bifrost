export const canteenMockData = {
  categories: ['All', 'Breakfast', 'Lunch Specials', 'Snacks', 'Beverages'],
  items: [
    { id: 'c-1', name: 'Paneer Butter Masala Thali', category: 'Lunch Specials', price: 149, isVeg: true, rating: 4.9, prepTime: '8 mins', popular: true, image: null },
    { id: 'c-2', name: 'Grilled Chicken Club Sandwich', category: 'Snacks', price: 129, isVeg: false, rating: 4.8, prepTime: '6 mins', popular: true, image: null },
    { id: 'c-3', name: 'Iced Cold Coffee with Ice Cream', category: 'Beverages', price: 69, isVeg: true, rating: 4.9, prepTime: '3 mins', popular: true, image: null },
    { id: 'c-4', name: 'South Indian Masala Dosa', category: 'Breakfast', price: 79, isVeg: true, rating: 4.7, prepTime: '5 mins', popular: false, image: null },
    { id: 'c-5', name: 'Mexican Veg Burrito Bowl', category: 'Lunch Specials', price: 139, isVeg: true, rating: 4.6, prepTime: '7 mins', popular: false, image: null },
  ],
  liveQueue: {
    activeOrders: 14,
    avgWaitMinutes: 6,
    pickupCounter: 'Counter 2 (Central Quad)',
  },
};
