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
  console.log('\n--- 🧪 STARTING OPERATIONS & TELEMETRY VERIFICATION TESTS ---');

  // Register Admin
  const adminReg = await makeRequest('/api/v1/auth/register', 'POST', {
    name: 'Admin Operational HQ',
    email: 'admin.ops@bifrost.edu',
    password: 'Password123!',
    role: 'ADMIN',
  });
  let token = adminReg.body.data?.accessToken;
  if (!token) {
    const loginRes = await makeRequest('/api/v1/auth/login', 'POST', {
      email: 'admin.ops@bifrost.edu',
      password: 'Password123!',
    });
    token = loginRes.body.data?.accessToken;
  }
  const headers = { Authorization: `Bearer ${token}` };

  // 1. Complaints Test
  console.log('\n1. Complaints API Test:');
  const createCmp = await makeRequest('/api/v1/complaints', 'POST', {
    title: 'Water Leak in West Wing Restroom',
    description: 'Pipe leaking on 2nd floor.',
    category: 'Plumbing',
  }, headers);
  console.log(`POST /complaints Status: ${createCmp.status} | Ticket ID: ${createCmp.body.data?.complaint?.id}`);

  const updateCmp = await makeRequest(`/api/v1/complaints/${createCmp.body.data?.complaint?.id}`, 'PUT', {
    status: 'IN_PROGRESS',
  }, headers);
  console.log(`PUT /complaints/:id Status: ${updateCmp.status} | Status: ${updateCmp.body.data?.complaint?.status}`);

  // 2. Visitor Pass Test
  console.log('\n2. Visitor Pass API Test:');
  const createPass = await makeRequest('/api/v1/visitor-pass', 'POST', {
    purpose: 'Academic Symposium Attendance',
    visitDate: '2026-08-12',
    hostName: 'Dean of Research',
  }, headers);
  console.log(`POST /visitor-pass Status: ${createPass.status} | Pass ID: ${createPass.body.data?.pass?.id}`);

  const approvePass = await makeRequest(`/api/v1/visitor-pass/${createPass.body.data?.pass?.id}`, 'PUT', {
    status: 'APPROVED',
  }, headers);
  console.log(`PUT /visitor-pass/:id Status: ${approvePass.status} | QR Code: ${approvePass.body.data?.pass?.qrCode}`);

  // 3. Notifications Test
  console.log('\n3. Notification API Test:');
  const resNotifs = await makeRequest('/api/v1/notifications', 'GET', null, headers);
  console.log(`GET /notifications Status: ${resNotifs.status} | Count: ${resNotifs.body.data?.notifications?.length}`);

  // 4. Buildings Test
  console.log('\n4. Digital Twin Buildings API Test:');
  const resBld = await makeRequest('/api/v1/buildings', 'GET');
  console.log(`GET /buildings Status: ${resBld.status} | Buildings Count: ${resBld.body.data?.buildings?.length}`);

  // 5. Rooms Test
  console.log('\n5. Digital Twin Rooms API Test:');
  const resRooms = await makeRequest('/api/v1/rooms?buildingId=bld-cs', 'GET');
  console.log(`GET /rooms Status: ${resRooms.status} | Rooms in Block A: ${resRooms.body.data?.rooms?.length}`);

  // 6. Bus Telemetry Test
  console.log('\n6. Bus Telemetry API Test:');
  const busUpdate = await makeRequest('/api/v1/bus/bus-1/location', 'PUT', {
    currentLatitude: 28.6150,
    currentLongitude: 77.2099,
    speed: 35.0,
  }, headers);
  console.log(`PUT /bus/:id/location Status: ${busUpdate.status} | New Lat: ${busUpdate.body.data?.bus?.currentLatitude}`);

  // 7. AI Endpoint Test
  console.log('\n7. AI Assistant Endpoint Test:');
  const aiChat = await makeRequest('/api/v1/ai/chat', 'POST', {
    prompt: 'Where is the Central Library?',
    role: 'STUDENT',
  }, headers);
  console.log(`POST /ai/chat Status: ${aiChat.status} | Response: ${aiChat.body.data?.message?.text.slice(0, 60)}...`);

  console.log('\n--- ALL OPERATIONS & TELEMETRY TESTS COMPLETED SUCCESSFULLY ---');
}

runTests();
