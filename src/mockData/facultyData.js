export const facultyMockData = {
  profile: {
    name: 'Dr. Sarah Connor',
    department: 'School of Artificial Intelligence',
    title: 'Associate Professor & Research Lead',
    facultyId: 'FAC-2026-042',
  },
  stats: [
    { title: "Today's Lectures", value: '4 Classes', change: 'On Schedule', trend: 'up', subtitle: '180 Enrolled Students' },
    { title: 'Pending Reviews', value: '14 Papers', change: 'Due Friday', trend: 'down', subtitle: 'CS301 Midterm Papers' },
    { title: 'Research Grants', value: '₹45 Lakhs', change: 'Active', trend: 'up', subtitle: 'AI Twin Optimization' },
    { title: 'Room Availability', value: '6 Rooms Free', change: 'Block C', trend: 'up', subtitle: 'Next 2 Hours' },
  ],
  teachingSchedule: [
    { id: 'fc-1', time: '09:30 AM', course: 'CS301 — Advanced Algorithms', room: 'Room 204, Science Bldg', students: 45, status: 'Completed' },
    { id: 'fc-2', time: '11:30 AM', course: 'AI402 — Neural Networks & Deep Learning', room: 'Lab B2, Tech Wing', students: 38, status: 'Active Now' },
    { id: 'fc-3', time: '02:00 PM', course: 'CS508 — Distributed Systems Lecture', room: 'Auditorium A1', students: 60, status: 'Upcoming' },
    { id: 'fc-4', time: '04:00 PM', course: 'Faculty Research Committee Meeting', room: 'Conference Room 3', students: 12, status: 'Upcoming' },
  ],
  attendanceSummary: [
    { course: 'CS301 Algorithms', percentage: 92, totalStudents: 45 },
    { course: 'AI402 Deep Learning', percentage: 86, totalStudents: 38 },
    { course: 'CS508 Distributed Systems', percentage: 89, totalStudents: 60 },
  ],
  pendingEvaluations: [
    { id: 'ev-1', title: 'Neural Nets Assignment #3', submitted: '38/38', deadline: 'Jul 27, 2026', status: 'Needs Grading' },
    { id: 'ev-2', title: 'Algorithms Midterm Term Paper', submitted: '42/45', deadline: 'Jul 30, 2026', status: 'In Review' },
  ],
};
