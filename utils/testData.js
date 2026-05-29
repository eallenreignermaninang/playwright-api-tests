// JSONPlaceholder uses these resource types
// Each one represents a different API endpoint we'll test

const endpoints = {
  posts: '/posts',
  comments: '/comments',
  users: '/users',
};

// Sample post we'll use when creating new data (POST request)
const newPost = {
  title: 'Automated Test Post',
  body: 'This post was created by a Playwright API test.',
  userId: 1,
};

// Sample updated post we'll use when updating data (PUT request)
const updatedPost = {
  id: 1,
  title: 'Updated Test Post',
  body: 'This post was updated by a Playwright API test.',
  userId: 1,
};

module.exports = { endpoints, newPost, updatedPost };