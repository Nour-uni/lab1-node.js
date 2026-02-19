// Test what happens when file doesn't exist
const event = await fs.readFile('nonexistent.json', 'utf8');
// Your error handling should catch this gracefully
