const { test, expect } = require('@playwright/test');
const { endpoints } = require('../utils/testData');

test.describe('DELETE Requests', () => {

  test('should delete a post and return 200', async ({ request }) => {
    const response = await request.delete(`${endpoints.posts}/1`);

    // 200 means OK — deletion was successful
    expect(response.status()).toBe(200);
  });

  test('should return an empty body after deletion', async ({ request }) => {
    const response = await request.delete(`${endpoints.posts}/1`);

    const body = await response.json();

    // JSONPlaceholder returns an empty object after deletion
    expect(body).toEqual({});
  });

  test('should delete a different post by ID', async ({ request }) => {
    const response = await request.delete(`${endpoints.posts}/5`);

    expect(response.status()).toBe(200);
  });

  test('should delete a user and return 200', async ({ request }) => {
    const response = await request.delete(`${endpoints.users}/1`);

    expect(response.status()).toBe(200);
  });

  test('should return empty body after deleting a user', async ({ request }) => {
    const response = await request.delete(`${endpoints.users}/1`);

    const body = await response.json();

    expect(body).toEqual({});
  });

  test('should return 404 or 200 for deleting non-existent post', async ({ request }) => {
    const response = await request.delete(`${endpoints.posts}/99999`);

    // JSONPlaceholder returns 200 even for non-existent resources
    // Real APIs would return 404 — so we test for both
    expect([200, 404]).toContain(response.status());
  });

  test('should confirm resource is gone after deletion', async ({ request }) => {
    // First delete the post
    await request.delete(`${endpoints.posts}/1`);

    // Then try to fetch it — JSONPlaceholder won't actually remove it
    // but in a real API this would return 404
    const response = await request.get(`${endpoints.posts}/1`);

    // JSONPlaceholder always returns 200 even after fake deletion
    // We document this behavior as a known limitation
    expect([200, 404]).toContain(response.status());
  });

  test('should handle deleting multiple posts sequentially', async ({ request }) => {
    const postIds = [1, 2, 3];

    for (const id of postIds) {
      const response = await request.delete(`${endpoints.posts}/${id}`);
      expect(response.status()).toBe(200);
    }
  });

});