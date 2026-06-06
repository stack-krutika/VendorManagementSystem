import { createSlice } from '@reduxjs/toolkit';

const initialVendors = [
  {
    id: '1',
    name: 'Global Tech Solutions',
    email: 'contact@globaltech.com',
    phone: '+1 555-0199',
    category: 'IT Services',
    status: 'Active',
    score: 92,
    address: '100 Silicon Valley, San Jose, CA',
    paymentTerms: 'Net 30',
    contactPerson: 'Alex Rivera'
  },
  {
    id: '2',
    name: 'Apex Logistics',
    email: 'info@apexlogistics.com',
    phone: '+1 555-0142',
    category: 'Logistics',
    status: 'Active',
    score: 85,
    address: '450 Shipping Blvd, Houston, TX',
    paymentTerms: 'Net 15',
    contactPerson: 'Sarah Jenkins'
  },
  {
    id: '3',
    name: 'Summit Food Supplies',
    email: 'order@summitfood.com',
    phone: '+1 555-0188',
    category: 'Catering',
    status: 'Pending',
    score: 74,
    address: '12 Fresh Way, New York, NY',
    paymentTerms: 'Due on Receipt',
    contactPerson: 'Michael Chang'
  },
  {
    id: '4',
    name: 'Vanguard Office Products',
    email: 'sales@vanguard.com',
    phone: '+1 555-0123',
    category: 'Office Supplies',
    status: 'Suspended',
    score: 48,
    address: '789 Business Rd, Chicago, IL',
    paymentTerms: 'Net 45',
    contactPerson: 'Emma Watson'
  }
];

const vendorSlice = createSlice({
  name: 'vendors',
  initialState: {
    list: initialVendors,
    selectedVendorId: null,
    searchQuery: '',
    filterCategory: 'All',
    filterStatus: 'All'
  },
  reducers: {
    addVendor: (state, action) => {
      const newVendor = {
        ...action.payload,
        id: String(state.list.length + 1 + Date.now()),
        score: action.payload.score || 100, // Default perfect starting score
        status: action.payload.status || 'Pending'
      };
      state.list.push(newVendor);
    },
    updateVendor: (state, action) => {
      const index = state.list.findIndex(v => v.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = { ...state.list[index], ...action.payload };
      }
    },
    deleteVendor: (state, action) => {
      state.list = state.list.filter(v => v.id !== action.payload);
      if (state.selectedVendorId === action.payload) {
        state.selectedVendorId = null;
      }
    },
    selectVendor: (state, action) => {
      state.selectedVendorId = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setFilterCategory: (state, action) => {
      state.filterCategory = action.payload;
    },
    setFilterStatus: (state, action) => {
      state.filterStatus = action.payload;
    }
  }
});

export const {
  addVendor,
  updateVendor,
  deleteVendor,
  selectVendor,
  setSearchQuery,
  setFilterCategory,
  setFilterStatus
} = vendorSlice.actions;

export default vendorSlice.reducer;
