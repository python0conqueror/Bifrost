export const visitorMockData = {
  profile: {
    name: 'Marcus Wright',
    organization: 'Global Tech Delegates',
    passId: 'VP-2026-9912',
    validUntil: 'Jul 25, 2026 • 08:00 PM',
    gateEntry: 'Main Gate 1',
  },
  stats: [
    { title: 'Events Today', value: '3 Open', change: 'Public Access', trend: 'up', subtitle: 'AI Symposium Active' },
    { title: 'Parking Available', value: '42 Slots Free', change: 'Lot B (North)', trend: 'up', subtitle: 'EV Charging Available' },
    { title: 'Buildings Open', value: '16 Active', change: 'Guest Access', trend: 'up', subtitle: 'Visitor Badges Required' },
    { title: 'Est Walking Time', value: '4 mins', change: 'To Library', trend: 'up', subtitle: 'Central Covered Path' },
  ],
  parkingLots: [
    { id: 'p1', name: 'Visitor Parking Lot A (Main Gate)', total: 50, open: 18, status: 'Available' },
    { id: 'p2', name: 'Visitor Parking Lot B (North Wing)', total: 60, open: 24, status: 'Available' },
    { id: 'p3', name: 'Auditorium Underground Garage', total: 40, open: 0, status: 'Full' },
  ],
  diningGuide: [
    { name: 'Central Food Court', location: 'Student Center, Floor 1', hours: '08:00 AM - 09:00 PM', rating: '4.8 ★' },
    { name: 'Innovation Cafe & Bakery', location: 'Innovation Hub Lounge', hours: '07:30 AM - 08:00 PM', rating: '4.9 ★' },
  ],
  emergencyContacts: [
    { label: 'Campus Security HQ', phone: '+91 98765-00001' },
    { label: 'Visitor Helpdesk Desk 1', phone: '+91 98765-00002' },
    { label: 'Medical Emergency Station', phone: '+91 98765-00003' },
  ],
};
