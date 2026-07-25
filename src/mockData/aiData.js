export const aiPromptsByPage = {
  '/student/digital-twin': [
    'Find an empty study classroom near me',
    'Which building has the highest occupancy right now?',
    'Navigate to Science Building Room 204',
    'Show IoT sensor telemetry for Innovation Hub',
  ],
  '/student/library': [
    'Search for Artificial Intelligence textbooks',
    'When is my borrowed Algorithms book due?',
    'Are there quiet study pods available on Floor 2?',
    'How do I renew my active library loans?',
  ],
  '/student/bus': [
    'Where is Campus Bus Route 4 right now?',
    'What is the ETA for North Express at Hostel Gate 2?',
    'Show bus seat availability schedule',
  ],
  '/student/bookings': [
    'Find empty computer labs for group project',
    'Book Smart Study Room 204 for 2:00 PM today',
    'What equipment is available in AI Lab B2?',
  ],
  '/student/complaints': [
    'Report HVAC cooling failure in Block D Room 204',
    'What is the status of ticket #CMP-1042?',
    'Show critical security alerts today',
  ],
  default: [
    'What is my class schedule today?',
    'Find an empty classroom with AC & Wi-Fi',
    'Show today\'s canteen lunch specials',
    'Track my campus bus ETA',
    'Search library books for Machine Learning',
  ],
};

export const aiMockResponses = {
  classroom: {
    text: "I scanned the campus IoT Digital Twin. Here is the nearest available study room matching your criteria:",
    actionCard: {
      type: 'ROOM_BOOKING',
      title: 'Smart Study Room E-203 (Engineering Block)',
      details: 'Capacity: 60 • Equipment: 4K Smart Board, Dual AC, Wi-Fi 6',
      actionText: 'Book Room E-203 Now',
      actionPath: '/student/bookings',
    },
  },
  schedule: {
    text: "Here is your upcoming timetable for today:",
    actionCard: {
      type: 'SCHEDULE_VIEW',
      title: 'CS301 — Algorithms (Prof. Kumar)',
      details: '09:00 AM - 10:30 AM • Room 204, Science Bldg (Active Now)',
      actionText: 'Get Turn-by-Turn Directions',
      actionPath: '/student/digital-twin',
    },
  },
  bus: {
    text: "Live GPS Telemetry for Campus Transit:",
    actionCard: {
      type: 'BUS_TRACK',
      title: 'Route 4 — North Express (Bus #14)',
      details: 'ETA: 4 mins at Hostel Gate 2 • 18/40 Seats Open • Status: On Time',
      actionText: 'Open Live Bus Tracker',
      actionPath: '/student/bus',
    },
  },
  library: {
    text: "I found 3 matching textbooks in the Central Library catalog:",
    actionCard: {
      type: 'LIBRARY_SEARCH',
      title: 'Artificial Intelligence: A Modern Approach (4th Ed)',
      details: 'Shelf AI-201 (Floor 3) • 2 / 6 Copies Available for Checkout',
      actionText: 'Reserve Instant Pickup',
      actionPath: '/student/library',
    },
  },
  canteen: {
    text: "Today's Student Canteen Special Menu:",
    actionCard: {
      type: 'CANTEEN_ORDER',
      title: 'Special Thali (₹149) & Cold Coffee (₹49)',
      details: 'Pickup Counter 2 • Estimated Prep Time: 8 mins',
      actionText: 'Pre-Order Lunch Now',
      actionPath: '/student/canteen',
    },
  },
  default: {
    text: "I am BIFROST Core AI. I have full context of your role, current location, schedule, and smart campus IoT sensors. How can I assist you?",
  },
};
