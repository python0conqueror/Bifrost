import { ROUTES } from '../../config/routes';

const STORAGE_CHAT_KEY = 'bifrost_ai_chat_history';

export const aiService = {
  async sendMessage(messageText, context = {}) {
    // Simulate natural AI thinking & response delay
    await new Promise((r) => setTimeout(r, 650));

    const lower = messageText.toLowerCase().trim();
    const userRole = (context.role || 'student').toLowerCase();
    const userName = context.userName || 'Campus User';

    let text = '';
    let actionCard = null;

    // 1. Campus Map & Indoor Navigation Intent
    if (lower.includes('map') || lower.includes('navigate') || lower.includes('where is') || lower.includes('block') || lower.includes('location')) {
      text = `I located the destination on the BIFROST 2.5D Digital Twin Canvas. Turn-by-turn indoor wayfinding is active.`;
      actionCard = {
        type: 'ROOM_BOOKING',
        title: 'Smart Campus 2.5D Map Navigation',
        details: 'Destination: Science & Engineering Block • 450 meters from current position',
        actionText: 'Open 2.5D Campus Map',
        actionPath: userRole === 'visitor' ? ROUTES.VISITOR.CAMPUS_MAP : ROUTES.STUDENT.MAP,
      };
    }
    // 2. Bus & Transit Intent
    else if (lower.includes('bus') || lower.includes('eta') || lower.includes('transit') || lower.includes('hostel')) {
      text = `Live GPS transit telemetry indicates Route 4 (North Express) is currently en route to Hostel Gate 2.`;
      actionCard = {
        type: 'BUS_TRACK',
        title: 'Route 4 — North Express (Bus #14)',
        details: 'ETA: 4 mins • 18 / 40 Seats Open • Driver: Captain R. Singh',
        actionText: 'Open Live Bus Tracker',
        actionPath: ROUTES.STUDENT.BUS,
      };
    }
    // 3. Library Intent
    else if (lower.includes('book') || lower.includes('library') || lower.includes('operating system') || lower.includes('ai')) {
      text = `I searched the Central Library catalog. Here are the matching textbook holdings and physical shelf locations:`;
      actionCard = {
        type: 'LIBRARY_SEARCH',
        title: 'Artificial Intelligence: A Modern Approach (4th Edition)',
        details: 'Location: Shelf AI-201 (Floor 3) • 2 / 6 Physical Copies Available',
        actionText: 'Reserve Book in Library',
        actionPath: ROUTES.STUDENT.LIBRARY,
      };
    }
    // 4. Attendance & Academic Intent
    else if (lower.includes('attendance') || lower.includes('shortage')) {
      if (userRole === 'student') {
        text = `Your overall attendance stands at 88% across 5 enrolled courses. CS301: 92%, EC202: 84%, AI305: 88%. You are safely above the 75% threshold.`;
      } else if (userRole === 'faculty') {
        text = `Your CS301 class attendance roster for today is 94% verified (42 / 45 students present).`;
      } else {
        text = `Attendance tracking is active for all enrolled university students.`;
      }
    }
    // 5. Faculty / Classes / Timetable Intent
    else if (lower.includes('class') || lower.includes('timetable') || lower.includes('lecture') || lower.includes('faculty')) {
      if (userRole === 'faculty') {
        text = `Dr. Chen, your next lecture CS301 (Algorithms) is scheduled at 10:00 AM in Engineering Block Room 204.`;
      } else {
        text = `Your next scheduled lecture is CS301 Algorithms at 10:00 AM in Science Block Room 204 with Prof. Kumar.`;
      }
    }
    // 6. Events Intent
    else if (lower.includes('event') || lower.includes('symposium') || lower.includes('hackathon')) {
      text = `Here is the featured upcoming public event on campus today:`;
      actionCard = {
        type: 'ROOM_BOOKING',
        title: 'Annual Robotics & AI Tech Summit 2026',
        details: 'Time: 02:00 PM • Venue: Main Auditorium • 120 / 1200 RSVPs',
        actionText: 'View Events & Register',
        actionPath: userRole === 'visitor' ? ROUTES.VISITOR.EVENTS : ROUTES.STUDENT.EVENTS,
      };
    }
    // 7. Complaints & Maintenance Intent
    else if (lower.includes('complaint') || lower.includes('hvac') || lower.includes('repair') || lower.includes('broken')) {
      text = `I can help you file a maintenance or security ticket directly with Campus Facilities HQ.`;
      actionCard = {
        type: 'ROOM_BOOKING',
        title: 'Campus Issue Tracker & Facilities HQ',
        details: 'Report HVAC failures, IT network outages, or security incidents',
        actionText: 'File Maintenance Ticket',
        actionPath: ROUTES.STUDENT.COMPLAINTS,
      };
    }
    // 8. Lost & Found Intent
    else if (lower.includes('lost') || lower.includes('found') || lower.includes('wallet') || lower.includes('key')) {
      text = `Campus Security registered 4 new items in the Lost & Found portal today.`;
      actionCard = {
        type: 'LIBRARY_SEARCH',
        title: 'Lost & Found Inventory Desk',
        details: 'Search lost wallets, keys, electronics, and ID cards',
        actionText: 'Open Lost & Found',
        actionPath: ROUTES.STUDENT.LOST_FOUND,
      };
    }
    // 9. Visitor Pass Intent
    else if (lower.includes('visitor') || lower.includes('pass') || lower.includes('gate') || lower.includes('guest')) {
      text = `Visitors must submit a gate pass request for Campus Administration approval:`;
      actionCard = {
        type: 'ROOM_BOOKING',
        title: 'Digital Visitor Gate Pass Clearance',
        details: 'Status: PENDING ADMIN APPROVAL • Main Gate 1 Checkpoint',
        actionText: 'Request Visitor Pass',
        actionPath: ROUTES.VISITOR.VISITOR_PASS,
      };
    }
    // 10. Emergency & SOS Intent
    else if (lower.includes('emergency') || lower.includes('sos') || lower.includes('contact') || lower.includes('help')) {
      text = `BIFROST Emergency Control Desk is active 24/7. Quick Contact: Security HQ (+91 98765-43210), Medical Center (+91 98765-43211).`;
      actionCard = {
        type: 'ROOM_BOOKING',
        title: 'Campus Emergency Dispatch Desk',
        details: 'Instant GPS SOS Beacon & Emergency Hotline Contacts',
        actionText: 'Open Emergency Desk',
        actionPath: userRole === 'visitor' ? ROUTES.VISITOR.CAMPUS_GUIDE : ROUTES.STUDENT.EMERGENCY,
      };
    }
    // 11. Canteen Intent
    else if (lower.includes('canteen') || lower.includes('food') || lower.includes('menu') || lower.includes('lunch')) {
      text = `Today's featured student canteen specials:`;
      actionCard = {
        type: 'CANTEEN_ORDER',
        title: 'Executive Thali Combo & Espresso Coffee',
        details: 'Counter 2 • Prep Time: 8 mins • Pickup Available',
        actionText: 'Pre-Order Lunch Now',
        actionPath: ROUTES.STUDENT.CANTEEN,
      };
    }
    // 12. Announcements Intent
    else if (lower.includes('announcement') || lower.includes('notice') || lower.includes('circular')) {
      text = `Official campus circular issued today: "Mid-Semester Examination Timetable Released by Registrar."`;
      actionCard = {
        type: 'LIBRARY_SEARCH',
        title: 'University Announcements & Broadcasts',
        details: 'Issued by Registrar Office • Pinned Circular',
        actionText: 'View All Notices',
        actionPath: ROUTES.STUDENT.ANNOUNCEMENTS,
      };
    }
    // Fallback Error Response (Part 9 Requirement)
    else {
      text = `I couldn't find exact records for "${messageText}" yet, but I can help you with campus navigation, bus schedules, library catalog, visitor passes, events, announcements, emergency contacts, and campus maintenance.`;
    }

    return {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      text,
      actionCard,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  },
};

export const promptService = {
  getSuggestedPrompts(pathname = '/', role = 'student') {
    const userRole = (role || 'student').toLowerCase();

    if (userRole === 'faculty') {
      return [
        '🧑‍🏫 My classes today',
        '📢 Broadcast announcement',
        '📚 Check lab resources',
        '🆘 Emergency contacts',
      ];
    }

    if (userRole === 'visitor') {
      return [
        '📍 Campus Map',
        '🪪 Visitor Pass',
        '🎉 Today\'s Events',
        '🆘 Emergency contacts',
      ];
    }

    if (userRole === 'admin') {
      return [
        '📊 Campus Analytics',
        '👥 User Management',
        '🪪 Visitor Pass Approvals',
        '🆘 Security Alerts',
      ];
    }

    // Default Student Chips (PART 2 Requirement)
    return [
      '📍 Campus Map',
      '🚌 Bus Timings',
      '📚 Library',
      '🍔 Canteen',
      '📢 Announcements',
      '🎉 Events',
      '🆘 Emergency',
      '🧑‍🏫 Faculty',
      '🎓 Attendance',
      '🪪 Visitor Pass',
    ];
  },
};

export const contextService = {
  getCurrentContext(pathname = '/', user = null) {
    return {
      pathname,
      role: user?.role || 'student',
      userName: user?.name || 'Alex Johnson',
      timestamp: new Date().toISOString(),
    };
  },
};

export const conversationService = {
  getHistory() {
    try {
      const data = localStorage.getItem(STORAGE_CHAT_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveHistory(messages) {
    try {
      // Retain max 20 messages per PART 6 requirement
      const historyToSave = messages.slice(-20);
      localStorage.setItem(STORAGE_CHAT_KEY, JSON.stringify(historyToSave));
    } catch (e) {
      console.warn('Failed to save chat history to localStorage', e);
    }
  },

  clearHistory() {
    localStorage.removeItem(STORAGE_CHAT_KEY);
  },
};
