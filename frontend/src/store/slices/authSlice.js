import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '../../api/apiClient';
import { ENDPOINTS } from '../../api/endpoints';

// Default users for convenient testing and demo purposes
const defaultUsers = [
  {
    id: 1,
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
    id: 2,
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
    id: 3,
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
    id: 4,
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

// Session Persistence Initialization
const storedToken = localStorage.getItem('token');
const storedUser = localStorage.getItem('user');
let initialUser = null;
let initialAuth = false;

if (storedToken && storedUser) {
  try {
    initialUser = JSON.parse(storedUser);
    initialAuth = true;
  } catch (e) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
}

// Async Thunk: Login User
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ username, password }, thunkAPI) => {
    try {
      const response = await apiClient.post(ENDPOINTS.LOGIN, { username, password });
      const { token, user } = response.data;
      
      // Save token and user info to localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      return user;
    } catch (error) {
      // Extract detailed error message
      const errMsg = error.response?.data?.detail || error.response?.data?.message || 'Invalid username or password.';
      return thunkAPI.rejectWithValue(errMsg);
    }
  }
);

// Async Thunk: Register User
export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (formData, thunkAPI) => {
    try {
      // Map frontend camelCase to backend snake_case payload
      const payload = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        country: formData.country,
        additional_info: formData.additionalInfo || '',
        password: formData.password || 'password',
        avatar: formData.avatarUrl || null
      };

      const response = await apiClient.post(ENDPOINTS.REGISTER, payload);
      const { token, user } = response.data;

      // Save token and user info to localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      return user;
    } catch (error) {
      const errMsg = error.response?.data || 'Registration failed.';
      return thunkAPI.rejectWithValue(errMsg);
    }
  }
);

// Async Thunk: Create User (Admin user registration without login session overwrite)
export const createUser = createAsyncThunk(
  'auth/createUser',
  async (formData, thunkAPI) => {
    try {
      const payload = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        country: formData.country,
        additional_info: formData.additionalInfo || '',
        password: formData.password || 'password',
        avatar: formData.avatarUrl || null
      };

      const response = await apiClient.post(ENDPOINTS.REGISTER, payload);
      return response.data.user;
    } catch (error) {
      const errMsg = error.response?.data || 'Failed to create user.';
      return thunkAPI.rejectWithValue(errMsg);
    }
  }
);

// Async Thunk: Logout User
export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async (_, thunkAPI) => {
    try {
      await apiClient.post(ENDPOINTS.LOGOUT);
    } catch (error) {
      console.warn('API logout endpoint failed or unavailable. Clearing local session anyway.', error.message);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAuthenticated: initialAuth,
    currentUser: initialUser,
    registeredUsers: defaultUsers,
    authError: null,
    isLoading: false
  },
  reducers: {
    // Keep sync action fallback for easy manual controls or role switching
    switchRole: (state, action) => {
      if (state.currentUser) {
        state.currentUser.role = action.payload;
        localStorage.setItem('user', JSON.stringify(state.currentUser));
      }
    },
    clearError: (state) => {
      state.authError = null;
    },
    // Synchronous local logout option
    logout: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
      state.authError = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  },
  extraReducers: (builder) => {
    builder
      // Login flow
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.authError = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.currentUser = action.payload;
        state.authError = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.authError = action.payload;
      })
      
      // Register flow
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.authError = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.currentUser = action.payload;
        // Check if user already exists before pushing
        const userExists = state.registeredUsers.some(u => u.id === action.payload.id || u.email === action.payload.email);
        if (!userExists) {
          state.registeredUsers.push(action.payload);
        }
        state.authError = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        // Map key-value validation errors to readable string if object
        if (typeof action.payload === 'object' && action.payload !== null) {
          state.authError = Object.entries(action.payload)
            .map(([field, msgs]) => `${field}: ${Array.isArray(msgs) ? msgs.join(' ') : msgs}`)
            .join(' | ');
        } else {
          state.authError = action.payload || 'Registration failed.';
        }
      })
      
      // Logout flow
      .addCase(logoutUser.fulfilled, (state) => {
        state.currentUser = null;
        state.isAuthenticated = false;
        state.authError = null;
      })
      
      // Create user flow (Admin panel)
      .addCase(createUser.fulfilled, (state, action) => {
        const userExists = state.registeredUsers.some(u => u.id === action.payload.id || u.email === action.payload.email);
        if (!userExists) {
          state.registeredUsers.push(action.payload);
        }
      });
  }
});

export const { switchRole, clearError, logout } = authSlice.actions;
export default authSlice.reducer;

