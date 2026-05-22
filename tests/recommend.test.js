const request = require('supertest');
const express = require('express');
require('dotenv').config();

const recommendRouter = require('../src/routes/recommend');
const itemsRouter = require('../src/routes/items');

const app = express();
app.use(express.json());
app.use('/recommend', recommendRouter);
app.use('/items', itemsRouter);

describe('POST /recommend', () => {

  // Test 1: Valid profile returns recommendations
  it('should return top 3 recommendations for a valid profile', async () => {
    const res = await request(app)
      .post('/recommend')
      .send({
        name: 'Priya',
        age: 22,
        income: 150000,
        gender: 'female',
        occupation: 'student',
        state: 'Maharashtra'
      });
    expect(res.statusCode).toBe(200);
    expect(res.body.recommendations.length).toBeGreaterThan(0);
    expect(res.body.recommendations.length).toBeLessThanOrEqual(3);
  });

  // Test 2: Missing required fields
  it('should return 400 if required fields are missing', async () => {
    const res = await request(app)
      .post('/recommend')
      .send({
        name: 'Rahul'
      });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  // Test 3: No matching schemes - impossible age
  it('should return empty recommendations for no match profile', async () => {
    const res = await request(app)
      .post('/recommend')
      .send({
        name: 'Old Person',
        age: 200,
        income: 99999999,
        gender: 'male',
        occupation: 'student',
        state: 'Maharashtra'
      });
    expect(res.statusCode).toBe(200);
    expect(res.body.recommendations).toHaveLength(0);
  });

  // Test 4: Boundary age check
  it('should match schemes for minimum eligible age', async () => {
    const res = await request(app)
      .post('/recommend')
      .send({
        name: 'Young',
        age: 18,
        income: 100000,
        gender: 'male',
        occupation: 'farmer',
        state: 'Punjab'
      });
    expect(res.statusCode).toBe(200);
    expect(res.body.recommendations.length).toBeGreaterThan(0);
  });

  // Test 5: Response has correct structure
  it('should return recommendations with correct fields', async () => {
    const res = await request(app)
      .post('/recommend')
      .send({
        name: 'Sita',
        age: 25,
        income: 50000,
        gender: 'female',
        occupation: 'any',
        state: 'UP'
      });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('profile');
    expect(res.body).toHaveProperty('recommendations');
    if (res.body.recommendations.length > 0) {
      const first = res.body.recommendations[0];
      expect(first).toHaveProperty('rank');
      expect(first).toHaveProperty('scheme_name');
      expect(first).toHaveProperty('reasoning');
      expect(first).toHaveProperty('match_score');
    }
  });

});

describe('GET /items', () => {

  // Test 6: Unauthorized access blocked
  it('should return 401 without admin token', async () => {
    const res = await request(app).get('/items');
    expect(res.statusCode).toBe(401);
  });

});