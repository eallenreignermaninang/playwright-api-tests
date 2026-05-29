const { test, expect } = require('@playwright/test');
const { endpoints } = require('../utils/testData');

test.describe('GET Requests', () => {

  test('should fetch all posts and return 200', async ({ request }) => {
    const response = await request.get(endpoints.posts);

    // 200 means OK — server responded successfully
    expect(response.status()).toBe(200);
  });

  test('should fetch all posts and return an array', async ({ request }) => {
    const response = await request.get(endpoints.posts);
    const body = await response.json();

    // JSONPlaceholder has 100 posts
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBe(100);
  });

  test('should fetch a single post by ID', async ({ request }) => {
    const response = await request.get(`${endpoints.posts}/1`);

    expect(response.status()).toBe(200);

    const body = await response.json();

    // Confirm the response has the right shape
    expect(body).toHaveProperty('id', 1);
    expect(body).toHaveProperty('title');
    expect(body).toHaveProperty('body');
    expect(body).toHaveProperty('userId');
  });

  test('should return 404 for a post that does not exist', async ({ request }) => {
    const response = await request.get(`${endpoints.posts}/99999`);

    // 404 means Not Found — correct behavior for missing resources
    expect(response.status()).toBe(404);
  });

  test('should fetch all users and return 200', async ({ request }) => {
    const response = await request.get(endpoints.users);

    expect(response.status()).toBe(200);
  });

  test('should fetch all users and return an array of 10', async ({ request }) => {
    const response = await request.get(endpoints.users);
    const body = await response.json();

    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBe(10);
  });

  test('should fetch a single user and have correct fields', async ({ request }) => {
    const response = await request.get(`${endpoints.users}/1`);

    expect(response.status()).toBe(200);

    const body = await response.json();

    // A user should have these fields
    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('name');
    expect(body).toHaveProperty('email');
    expect(body).toHaveProperty('phone');
    expect(body).toHaveProperty('website');
  });

  test('should fetch comments for a specific post', async ({ request }) => {
    const response = await request.get(`${endpoints.comments}?postId=1`);

    expect(response.status()).toBe(200);

    const body = await response.json();

    // Post 1 has 5 comments on JSONPlaceholder
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBe(5);

    // Every comment should belong to post 1
    body.forEach(comment => {
      expect(comment.postId).toBe(1);
    });
  });

  test('should return correct content-type header', async ({ request }) => {
    const response = await request.get(endpoints.posts);

    // Server should tell us it's returning JSON
    expect(response.headers()['content-type']).toContain('application/json');
  });

});