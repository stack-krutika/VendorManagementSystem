import { createSlice } from '@reduxjs/toolkit';

// Default users for convenient testing and demo purposes
const defaultUsers = [
  {
    username: 'admin',
    password: 'password',
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@vendorbridge.com',
    phone: '+1 555-0100',
    role: 'Admin',
    country: 'United States',
    additionalInfo: 'System administrator account.'
  },
  {
    username: 'officer',
    password: 'password',
    firstName: 'Jane',
    lastName: 'Officer',
    email: 'officer@vendorbridge.com',
    phone: '+1 555-0111',
    role: 'Procurement Officer',
    country: 'Canada',
    additionalInfo: 'Main purchasing officer.'
  },
  {
    username: 'vendor',
    password: 'password',
    firstName: 'John',
    lastName: 'Vendor',
    email: 'vendor@vendorbridge.com',
    phone: '+1 555-0222',
    role: 'Vendor',
    country: 'Germany',
    additionalInfo: 'Global logistics vendor representative.'
  },
  {
    username: 'approver',
    password: 'password',
    firstName: 'Bob',
    lastName: 'Approver',
    email: 'approver@vendorbridge.com',
    phone: '+1 555-0333',
    role: 'Manager / Approver',
    country: 'United Kingdom',
    additionalInfo: 'VP of Finance and approvals head.'
  }
];

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAuthenticated: false,
    currentUser: null,
    registeredUsers: defaultUsers,
    authError: null
  },
  reducers: {
    login: (state, action) => {
      const { username, password } = action.payload;
      const user = state.registeredUsers.find(
        (u) => (u.username === username || u.email === username) && u.password === password
      );

      if (user) {
        state.isAuthenticated = true;
        state.currentUser = user;
        state.authError = null;
      } else {
        state.authError = 'Invalid username/email or password.';
      }
    },
    register: (state, action) => {
      const newUser = action.payload;
      // Generate username from email if not provided
      if (!newUser.username) {
        newUser.username = newUser.email.split('@')[0];
      }
      state.registeredUsers.push(newUser);
      
      // Auto login after registration
      state.currentUser = newUser;
      state.isAuthenticated = true;
      state.authError = null;
    },
    logout: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
      state.authError = null;
    },
    switchRole: (state, action) => {
      if (state.currentUser) {
        state.currentUser.role = action.payload;
      }
    },
    clearError: (state) => {
      state.authError = null;
    }
  }
});

export const { login, register, logout, switchRole, clearError } = authSlice.actions;
export default authSlice.reducer;
