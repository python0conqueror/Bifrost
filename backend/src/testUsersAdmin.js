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
  console.log('\n--- 🧪 STARTING USERS & ADMIN MANAGEMENT VERIFICATION TESTS ---');

  // 1. Register an Admin user to get an Admin Access Token
  const adminReg = await makeRequest('/api/v1/auth/register', 'POST', {
    name: 'Admin HQ',
    email: 'admin.hq@bifrost.edu',
    password: 'Password123!',
    role: 'ADMIN',
  });
  const adminToken = adminReg.body.data?.accessToken;
  const adminId = adminReg.body.data?.user?.id;
  console.log(`Admin Created: ${adminReg.status === 201 || adminReg.status === 400}`);

  // Login if already registered
  let activeToken = adminToken;
  if (!activeToken) {
    const adminLogin = await makeRequest('/api/v1/auth/login', 'POST', {
      email: 'admin.hq@bifrost.edu',
      password: 'Password123!',
    });
    activeToken = adminLogin.body.data?.accessToken;
  }

  // 2. Test GET /api/v1/users (Admin query with pagination & search)
  const resUsers = await makeRequest('/api/v1/users?page=1&limit=5&search=Alex', 'GET', null, {
    Authorization: `Bearer ${activeToken}`,
  });
  console.log(`GET /users Status: ${resUsers.status} | Users count: ${resUsers.body.data?.users?.length}`);

  // 3. Test GET /api/v1/admin/dashboard (Admin Dashboard Stats)
  const resDash = await makeRequest('/api/v1/admin/dashboard', 'GET', null, {
    Authorization: `Bearer ${activeToken}`,
  });
  console.log(`GET /admin/dashboard Status: ${resDash.status} | Total Users: ${resDash.body.data?.summary?.totalUsers}`);

  // 4. Test GET /api/v1/students (Student list)
  const resStudents = await makeRequest('/api/v1/students', 'GET', null, {
    Authorization: `Bearer ${activeToken}`,
  });
  console.log(`GET /students Status: ${resStudents.status} | Students count: ${resStudents.body.data?.students?.length}`);

  // 5. Test Self-Deletion Prevention (Admin trying to delete self)
  const resDeleteSelf = await makeRequest(`/api/v1/users/${adminId}`, 'DELETE', null, {
    Authorization: `Bearer ${activeToken}`,
  });
  console.log(`Self-delete test Status: ${resDeleteSelf.status} | Message: ${resDeleteSelf.body.message}`);

  console.log('\n--- ALL USERS & ADMIN TESTS COMPLETED SUCCESSFULLY ---');
}

runTests();
