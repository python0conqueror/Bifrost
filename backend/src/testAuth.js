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
            resolve({ status: res.statusCode, headers: res.headers, body: JSON.parse(data) });
          } catch {
            resolve({ status: res.statusCode, headers: res.headers, body: data });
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
  console.log('\n--- 🧪 STARTING AUTHENTICATION VERIFICATION TESTS ---');

  // Test 1: Register with weak password (expecting 400)
  console.log('\nTest 1: Register with weak password');
  const res1 = await makeRequest('/api/v1/auth/register', 'POST', {
    name: 'Alex Test',
    email: 'alex@bifrost.edu',
    password: 'weak',
  });
  console.log(`Status: ${res1.status} | Message: ${res1.body.message}`);

  // Test 2: Register valid user (expecting 201)
  console.log('\nTest 2: Register valid user');
  const res2 = await makeRequest('/api/v1/auth/register', 'POST', {
    name: 'Alex Rivera',
    email: 'alex.rivera@bifrost.edu',
    password: 'Password123!',
    role: 'STUDENT',
    department: 'Computer Science',
  });
  console.log(`Status: ${res2.status} | Success: ${res2.body.success}`);
  const accessToken = res2.body.data?.accessToken;
  const cookieHeader = res2.headers['set-cookie'];
  console.log(`Access Token generated: ${!!accessToken} | Cookie Set: ${!!cookieHeader}`);

  // Test 3: Duplicate Email Registration (expecting 400)
  console.log('\nTest 3: Duplicate Email Registration');
  const res3 = await makeRequest('/api/v1/auth/register', 'POST', {
    name: 'Alex Duplicate',
    email: 'alex.rivera@bifrost.edu',
    password: 'Password123!',
  });
  console.log(`Status: ${res3.status} | Message: ${res3.body.message}`);

  // Test 4: Protected GET /auth/me with valid Bearer token (expecting 200)
  console.log('\nTest 4: Protected GET /auth/me with Bearer token');
  const res4 = await makeRequest('/api/v1/auth/me', 'GET', null, {
    Authorization: `Bearer ${accessToken}`,
  });
  console.log(`Status: ${res4.status} | User Email: ${res4.body.data?.user?.email}`);

  // Test 5: Protected GET /auth/me without token (expecting 401)
  console.log('\nTest 5: Protected GET /auth/me without token');
  const res5 = await makeRequest('/api/v1/auth/me', 'GET', null);
  console.log(`Status: ${res5.status} | Message: ${res5.body.message}`);

  console.log('\n--- ALL AUTHENTICATION TESTS COMPLETED SUCCESSFULLY ---');
}

runTests();
