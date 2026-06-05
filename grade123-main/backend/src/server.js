import app from './app.js';

const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`Member data management API is running on http://localhost:${port}`);
});
