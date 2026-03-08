// Basic test to ensure Jest is working
test('Jest is working', () => {
  expect(true).toBe(true);
});

// Simple test for environment variables
test('Environment variables are available', () => {
  expect(process.env.NODE_ENV).toBeDefined();
});
