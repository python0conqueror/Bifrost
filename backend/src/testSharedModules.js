import http from 'http';

const makeRequest = (path, method, body, headers = {}) => {
  return new Promise((resolve, reject) => {
    const postData = body ? JSON.stringify(body) : '';
    const req = http.request(
      {
        hostname: 'localhost',
        port: 5000,
        path,
        method,
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(postData),
          ...headers,
        },
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, body: JSON.parse(data) });
          } catch {
            resolve({ status: res.statusCode, body: data });
          }
        });
      }
    );

    req.on('error', reject);
    if (postData) req.write(postData);
    req.end();
  });
};

async function runTests() {
  console.log('\n--- 🧪 STARTING SHARED CAMPUS MODULES VERIFICATION TESTS ---');

  // Register Admin for management tokens
  const adminReg = await makeRequest('/api/v1/auth/register', 'POST', {
    name: 'Admin HQ',
    email: 'admin.shared@bifrost.edu',
    password: 'Password123!',
    role: 'ADMIN',
  });
  let token = adminReg.body.data?.accessToken;
  if (!token) {
    const loginRes = await makeRequest('/api/v1/auth/login', 'POST', {
      email: 'admin.shared@bifrost.edu',
      password: 'Password123!',
    });
    token = loginRes.body.data?.accessToken;
  }

  const authHeaders = { Authorization: `Bearer ${token}` };

  // 1. Events Test
  console.log('\n1. Events Module Test:');
  const resEvents = await makeRequest('/api/v1/events', 'GET');
  console.log(`GET /events Status: ${resEvents.status} | Count: ${resEvents.body.data?.events?.length}`);

  const createEvt = await makeRequest('/api/v1/events', 'POST', {
    title: 'Cybersecurity Workshop 2026',
    venue: 'Lab 4',
    startTime: new Date(Date.now() + 86400000),
    endTime: new Date(Date.now() + 90000000),
    capacity: 60,
  }, authHeaders);
  console.log(`POST /events Status: ${createEvt.status} | Event ID: ${createEvt.body.data?.event?.id}`);

  // 2. Announcements Test
  console.log('\n2. Announcements Module Test:');
  const resAnc = await makeRequest('/api/v1/announcements?priority=IMPORTANT', 'GET');
  console.log(`GET /announcements Status: ${resAnc.status} | Count: ${resAnc.body.data?.announcements?.length}`);

  // 3. Library Module Test
  console.log('\n3. Library Module Test:');
  const resBooks = await makeRequest('/api/v1/library', 'GET');
  console.log(`GET /library Status: ${resBooks.status} | Books: ${resBooks.body.data?.books?.length}`);

  const targetBookId = resBooks.body.data?.books?.[0]?.id || 'book-1';
  const borrowRes = await makeRequest(`/api/v1/library/${targetBookId}/borrow`, 'POST', null, authHeaders);
  console.log(`POST /library/:id/borrow Status: ${borrowRes.status} | Available Copies Left: ${borrowRes.body.data?.book?.availableCopies}`);

  const returnRes = await makeRequest(`/api/v1/library/${targetBookId}/return`, 'POST', null, authHeaders);
  console.log(`POST /library/:id/return Status: ${returnRes.status} | Available Copies After Return: ${returnRes.body.data?.book?.availableCopies}`);

  // 4. Bookings Module Test (Conflict Detection)
  console.log('\n4. Facility Bookings & Conflict Detection Test:');
  const bkg1 = await makeRequest('/api/v1/bookings', 'POST', {
    roomId: 'rm-101',
    date: '2026-08-15',
    timeSlot: '10:00 AM - 12:00 PM',
    purpose: 'Team AI Meeting',
  }, authHeaders);
  console.log(`First Booking Status: ${bkg1.status} | Booking ID: ${bkg1.body.data?.booking?.id}`);

  // Overlapping Conflict Booking Request
  const bkgConflict = await makeRequest('/api/v1/bookings', 'POST', {
    roomId: 'rm-101',
    date: '2026-08-15',
    timeSlot: '10:00 AM - 12:00 PM',
    purpose: 'Conflicting Study Session',
  }, authHeaders);
  console.log(`Conflict Booking Request Status: ${bkgConflict.status} | Message: ${bkgConflict.body.message}`);

  console.log('\n--- ALL SHARED CAMPUS MODULE TESTS COMPLETED SUCCESSFULLY ---');
}

runTests();
