// Test API directly from server
const https = require('https');

const options = {
  hostname: 'v3.football.api-sports.io',
  path: '/fixtures?next=10&timezone=Asia/Ho_Chi_Minh',
  method: 'GET',
  headers: {
    'x-rapidapi-key': '1635fa4cd539eb410c84f44d5ca8688e',
    'x-rapidapi-host': 'v3.football.api-sports.io',
    'Accept': 'application/json'
  }
};

const req = https.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    try {
      const json = JSON.parse(data);
      console.log('Results:', json.results);
      console.log('Errors:', JSON.stringify(json.errors));
      console.log('Response length:', json.response?.length || 0);
      if (json.response && json.response.length > 0) {
        console.log('First fixture:', json.response[0].teams?.home?.name, 'vs', json.response[0].teams?.away?.name);
      }
    } catch (e) {
      console.error('Parse error:', e.message);
      console.log('Raw response (first 500 chars):', data.substring(0, 500));
    }
  });
});

req.on('error', (e) => {
  console.error('Request error:', e.message);
});

req.end();
