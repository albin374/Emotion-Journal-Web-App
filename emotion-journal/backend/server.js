const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = 'emotion_journal_secret_key';

// Middleware
app.use(cors());
app.use(bodyParser.json());

// File paths for storing data
const DATA_FILE = path.join(__dirname, 'emotions.json');
const USERS_FILE = path.join(__dirname, 'users.json');

// Initialize data files if they don't exist
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

if (!fs.existsSync(USERS_FILE)) {
  fs.writeFileSync(USERS_FILE, JSON.stringify([]));
}

// Helper function to read emotions from file
const readEmotions = () => {
  const data = fs.readFileSync(DATA_FILE);
  return JSON.parse(data);
};

// Helper function to write emotions to file
const writeEmotions = (emotions) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(emotions, null, 2));
};

// Helper function to read users from file
const readUsers = () => {
  const data = fs.readFileSync(USERS_FILE);
  return JSON.parse(data);
};

// Helper function to write users to file
const writeUsers = (users) => {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
};

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// POST endpoint for user registration
app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    // Validation
    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Username, email, and password are required' });
    }
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address' });
    }
    
    // Check if user already exists (by username or email)
    const users = readUsers();
    const existingUserByUsername = users.find(user => user.username === username);
    const existingUserByEmail = users.find(user => user.email === email);
    
    if (existingUserByUsername) {
      return res.status(400).json({ error: 'Username already exists' });
    }
    
    if (existingUserByEmail) {
      return res.status(400).json({ error: 'Email already registered' });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create new user
    const newUser = {
      id: Date.now().toString(),
      username,
      email,
      password: hashedPassword
    };
    
    // Add new user to users
    users.push(newUser);
    writeUsers(users);
    
    // Return success response
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to register user' });
  }
});

// POST endpoint for user login
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Validation
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }
    
    // Find user
    const users = readUsers();
    const user = users.find(user => user.username === username);
    
    if (!user) {
      return res.status(400).json({ error: 'Invalid username or password' });
    }
    
    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    
    if (!isValidPassword) {
      return res.status(400).json({ error: 'Invalid username or password' });
    }
    
    // Generate JWT token
    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '1h' });
    
    // Return success response with token
    res.json({ token, username: user.username });
  } catch (error) {
    res.status(500).json({ error: 'Failed to login' });
  }
});

// GET endpoint to retrieve all emotions (protected)
app.get('/api/entries', authenticateToken, (req, res) => {
  try {
    const emotions = readEmotions();
    // Filter emotions for the current user
    const userEmotions = emotions.filter(entry => entry.userId === req.user.id);
    res.json(userEmotions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve emotions' });
  }
});

// POST endpoint to add a new emotion entry (protected)
app.post('/api/entries', authenticateToken, (req, res) => {
  try {
    const { emotion, note } = req.body;
    
    // Validation
    if (!emotion || !note) {
      return res.status(400).json({ error: 'Emotion and note are required' });
    }
    
    // Read existing emotions
    const emotions = readEmotions();
    
    // Create new emotion entry
    const newEntry = {
      id: Date.now().toString(),
      userId: req.user.id,
      emotion,
      note,
      timestamp: new Date().toISOString()
    };
    
    // Add new entry to emotions
    emotions.push(newEntry);
    
    // Write updated emotions to file
    writeEmotions(emotions);
    
    // Return success response
    res.status(201).json(newEntry);
  } catch (error) {
    res.status(500).json({ error: 'Failed to save emotion' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});