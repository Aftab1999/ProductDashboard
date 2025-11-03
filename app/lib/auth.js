// Authentication utility functions

// Default users (in real app, this would be in database)
const defaultUsers = [
  { id: 1, email: 'user@example.com', password: 'password123', name: 'Demo User' },
  { id: 2, email: 'admin@securityboat.com', password: 'admin123', name: 'Admin User' }
];

// Get users from localStorage or use default
export const getUsers = () => {
  if (typeof window !== 'undefined') {
    const storedUsers = localStorage.getItem('users');
    return storedUsers ? JSON.parse(storedUsers) : defaultUsers;
  }
  return defaultUsers;
};

// Save users to localStorage
export const saveUsers = (users) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('users', JSON.stringify(users));
  }
};

// Register new user
export const registerUser = (email, password, name) => {
  const users = getUsers();
  
  // Check if user already exists
  if (users.find(user => user.email === email)) {
    return { success: false, message: 'User already exists' };
  }
  
  // Create new user
  const newUser = {
    id: users.length + 1,
    email,
    password, // In real app, hash the password
    name
  };
  
  users.push(newUser);
  saveUsers(users);
  
  return { success: true, message: 'Registration successful' };
};

// Login user
export const loginUser = (email, password) => {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('currentUser', JSON.stringify(user));
    return { success: true, user };
  }
  
  return { success: false, message: 'Invalid email or password' };
};

// Logout user
export const logout = () => {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('currentUser');
};

// Check if user is authenticated
export const isAuthenticated = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('isLoggedIn') === 'true';
  }
  return false;
};

// Get current user
export const getCurrentUser = () => {
  if (typeof window !== 'undefined') {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }
  return null;
};