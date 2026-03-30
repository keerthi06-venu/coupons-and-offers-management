const axios = require('axios');

// Test the backend API endpoints
async function testAPI() {
  try {
    console.log('Testing Coupons and Offers API...\n');

    // Test getting all coupons
    console.log('1. Testing GET /api/coupons');
    const couponsResponse = await axios.get('http://localhost:8080/api/coupons');
    console.log('✓ Coupons endpoint working');
    console.log(`Found ${couponsResponse.data.length} coupons\n`);

    // Test getting all offers
    console.log('2. Testing GET /api/offers');
    const offersResponse = await axios.get('http://localhost:8080/api/offers');
    console.log('✓ Offers endpoint working');
    console.log(`Found ${offersResponse.data.length} offers\n`);

    // Test getting active coupons
    console.log('3. Testing GET /api/coupons/active');
    const activeCouponsResponse = await axios.get('http://localhost:8080/api/coupons/active');
    console.log('✓ Active coupons endpoint working');
    console.log(`Found ${activeCouponsResponse.data.length} active coupons\n`);

    // Test getting active offers
    console.log('4. Testing GET /api/offers/active');
    const activeOffersResponse = await axios.get('http://localhost:8080/api/offers/active');
    console.log('✓ Active offers endpoint working');
    console.log(`Found ${activeOffersResponse.data.length} active offers\n`);

    console.log('✅ All API tests passed! The backend is working correctly.');

  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.log('❌ Backend server is not running. Please start the Spring Boot application first.');
      console.log('Run: cd backend && mvn spring-boot:run');
    } else {
      console.log('❌ API test failed:', error.message);
    }
  }
}

testAPI();