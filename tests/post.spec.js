const { test, expect } = require('@playwright/test');
const { endpoints, newPost } = require('../utils/testData');

test.describe('POST Requests', () => {

  test('should create a new post and return 201', async ({ request }) => {
    const response = await request.post(endpoints.posts, {
      data: newPost,
    });

    // 201 means Created — a new resource was successfully made
    expect(response.status()).toBe(201);
  });

  test('should return the created post in the response body', async ({ request }) => {
    const response = await request.post(endpoints.posts, {
      data: newPost,
    });

    const body = await response.json();

    // Server should echo back what we sent plus assign an ID
    expect(body).toHaveProperty('id');
    expect(body.title).toBe(newPost.title);
    expect(body.body).toBe(newPost.body);
    expect(body.userId).toBe(newPost.userId);
  });

  test('should assign an ID to the newly created post', async ({ request }) => {
    const response = await request.post(endpoints.posts, {
      data: newPost,
    });

    const body = await response.json();

    // Server should always assign an ID to new resources
    expect(body.id).toBeDefined();
    expect(typeof body.id).toBe('number');
  });

  test('should return correct content-type header after POST', async ({ request }) => {
    const response = await request.post(endpoints.posts, {
      data: newPost,
    });

    expect(response.headers()['content-type']).toContain('application/json');
  });

  test('should create a post with correct title', async ({ request }) => {
    const response = await request.post(endpoints.posts, {
      data: newPost,
    });

    const body = await response.json();

    expect(body.title).toBe('Automated Test Post');
  });

  test('should create a post with correct userId', async ({ request }) => {
    const response = await request.post(endpoints.posts, {
      data: newPost,
    });

    const body = await response.json();

    expect(body.userId).toBe(1);
  });

  test('should handle creating a post with missing title', async ({ request }) => {
    const response = await request.post(endpoints.posts, {
      data: {
        body: 'Post with no title',
        userId: 1,
      },
    });

    // JSONPlaceholder still returns 201 — but title should be absent
    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.title).toBeUndefined();
  });

  test('should handle creating a post with empty body', async ({ request }) => {
    const response = await request.post(endpoints.posts, {
      data: {},
    });

    // JSONPlaceholder accepts empty posts — real APIs may reject them
    expect(response.status()).toBe(201);
  });

});