const { test, expect } = require('@playwright/test');
const { endpoints, updatedPost } = require('../utils/testData');

test.describe('PUT Requests', () => {

  test('should update a post and return 200', async ({ request }) => {
    const response = await request.put(`${endpoints.posts}/1`, {
      data: updatedPost,
    });

    // 200 means OK — update was successful
    expect(response.status()).toBe(200);
  });

  test('should return the updated post in the response body', async ({ request }) => {
    const response = await request.put(`${endpoints.posts}/1`, {
      data: updatedPost,
    });

    const body = await response.json();

    // Server should echo back the updated data
    expect(body.id).toBe(1);
    expect(body.title).toBe(updatedPost.title);
    expect(body.body).toBe(updatedPost.body);
    expect(body.userId).toBe(updatedPost.userId);
  });

  test('should preserve the post ID after update', async ({ request }) => {
    const response = await request.put(`${endpoints.posts}/1`, {
      data: updatedPost,
    });

    const body = await response.json();

    // ID should never change when updating
    expect(body.id).toBe(1);
  });

  test('should return correct content-type header after PUT', async ({ request }) => {
    const response = await request.put(`${endpoints.posts}/1`, {
      data: updatedPost,
    });

    expect(response.headers()['content-type']).toContain('application/json');
  });

  test('should update the post title correctly', async ({ request }) => {
    const response = await request.put(`${endpoints.posts}/1`, {
      data: updatedPost,
    });

    const body = await response.json();

    expect(body.title).toBe('Updated Test Post');
  });

  test('should update the post body correctly', async ({ request }) => {
    const response = await request.put(`${endpoints.posts}/1`, {
      data: updatedPost,
    });

    const body = await response.json();

    expect(body.body).toBe('This post was updated by a Playwright API test.');
  });

  test('should update a different post by ID', async ({ request }) => {
    const response = await request.put(`${endpoints.posts}/5`, {
      data: {
        id: 5,
        title: 'Updated Post Five',
        body: 'Updating post number five.',
        userId: 1,
      },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(5);
    expect(body.title).toBe('Updated Post Five');
  });

  test('should return 500 or 404 for updating a non-existent post', async ({ request }) => {
    const response = await request.put(`${endpoints.posts}/99999`, {
      data: updatedPost,
    });

    // JSONPlaceholder returns 500 for non-existent resources on PUT
    // In real APIs this would typically be 404
    expect([404, 500]).toContain(response.status());
  });

});