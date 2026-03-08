// Basic test to ensure Jest is working
test('Jest is working', () => {
  expect(true).toBe(true);
});

// Simple test for server environment
test('Environment check', () => {
  expect(process.env).toBeDefined();
});
