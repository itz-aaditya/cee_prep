// src/auth/AuthContext.jsx

import React, { createContext, useState, useContext, useEffect } from 'react';

// Create the Auth Context
const AuthContext = createContext();

// Hardcoded admin user for demonstration (INSECURE FOR PRODUCTION)
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'adminpassword'; // Insecure: plaintext password

// AuthProvider now accepts addRegisteredUser as a prop
export const AuthProvider = ({ children, addRegisteredUser }) => {
  // Try to load user from localStorage on initial load
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem('currentUser');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error("Failed to parse user from localStorage:", error);
      return null;
    }
  });

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [user]);

  // Simulate user database (INSECURE FOR PRODUCTION)
  const getUsers = () => {
    try {
      const storedUsers = localStorage.getItem('users');
      let users = storedUsers ? JSON.parse(storedUsers) : [];
      // Add hardcoded admin if not already present
      if (!users.some(u => u.username === ADMIN_USERNAME)) {
        users.push({ id: 0, username: ADMIN_USERNAME, password: ADMIN_PASSWORD, role: 'admin', registrationDate: new Date().toISOString().split('T')[0] });
        localStorage.setItem('users', JSON.stringify(users));
      }
      return users;
    } catch (error) {
      console.error("Failed to parse users from localStorage:", error);
      // Fallback: return only admin if localStorage fails
      return [{ id: 0, username: ADMIN_USERNAME, password: ADMIN_PASSWORD, role: 'admin', registrationDate: new Date().toISOString().split('T')[0] }];
    }
  };

  const setUsers = (users) => {
    localStorage.setItem('users', JSON.stringify(users));
  };

  const login = (username, password) => {
    const users = getUsers();
    const foundUser = users.find(u => u.username === username && u.password === password);

    if (foundUser) {
      setUser({ username: foundUser.username, role: foundUser.role });
      return { success: true, role: foundUser.role };
    } else {
      return { success: false, message: 'Invalid username or password' };
    }
  };

  const register = (username, password) => {
    const users = getUsers();
    if (users.some(u => u.username === username)) {
      return { success: false, message: 'Username already exists' };
    }

    const newUser = {
      id: Date.now(), // Unique ID for the new user
      username,
      password,
      role: 'student', // New users default to 'student' role
      registrationDate: new Date().toISOString().split('T')[0], // Current date
    };

    setUsers([...users, newUser]); // Add to localStorage 'users'
    setUser({ username: newUser.username, role: newUser.role }); // Log in after registration

    // Call the addRegisteredUser function from AdminDataContext
    // This ensures the new user is added to the admin's view
    if (addRegisteredUser) { // Check if the prop is provided
      addRegisteredUser(newUser);
    }

    return { success: true, role: newUser.role };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the Auth Context
export const useAuth = () => {
  return useContext(AuthContext);
};