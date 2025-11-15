const express = require('express');
const path = require('path');
const app = express();

// Serve static files (CSS, images)
app.use(express.static(path.join(__dirname, 'public')));

// Custom middleware to check working hours
const workingHoursMiddleware = (req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon, ... 6=Sat
  const hour = now.getHours(); // 0-23

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next(); // continue to route handler
  } else {
    res.send('<h1>Sorry, the site is only available Monday to Friday, 9am to 5pm</h1>');
  }
};

app.use(workingHoursMiddleware);

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'home.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'services.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
