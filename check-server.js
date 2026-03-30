const http = require('http');

// Check if the server is running
const options = {
  hostname: 'localhost',
  port: 8080,
  path: '/api/coupons',
  method: 'GET'
};

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  console.log(`Headers: ${JSON.stringify(res.headers)}`);
  
  res.on('data', (chunk) => {
    console.log(`Response: ${chunk}`);
  });
  
  res.on('end', () => {
    console.log('Request completed');
  });
});

req.on('error', (err) => {
  console.error(`Error: ${err.message}`);
});

req.end();