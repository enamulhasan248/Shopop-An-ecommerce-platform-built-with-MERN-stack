import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api';

// Fetch cart from backend
export const fetchCart = createAsyncThunk('cart/fetchCart', async (_, { rejectWithValue }) => {
    try {
        const response = await api.get('/cart');
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to fetch cart');
    }
});

// Add item to cart
export const addToCart = createAsyncThunk('cart/addToCart', async ({ productId, quantity }, { rejectWithValue }) => {
    try {
        const response = await api.post('/cart', { productId, quantity });
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to add to cart');
    }
});

// Remove item from cart
export const removeFromCart = createAsyncThunk('cart/removeFromCart', async (itemId, { rejectWithValue }) => {
    try {
        const response = await api.delete(`/cart/${itemId}`);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to remove item');
    }
});

// Clear cart
export const clearCart = createAsyncThunk('cart/clearCart', async (_, { rejectWithValue }) => {
    try {
        await api.delete('/cart');
        return { items: [] }; // Return empty cart structure
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to clear cart');
    }
});

const initialState = {
    cartItems: [],
    cartId: null,
    loading: false,
    error: null,
    totalPrice: 0,
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        resetCart: (state) => {
            state.cartItems = [];
            state.cartId = null;
            state.totalPrice = 0;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Fetch Cart
            .addCase(fetchCart.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchCart.fulfilled, (state, action) => {
                state.loading = false;
                state.cartItems = action.payload.items || [];
                state.cartId = action.payload._id;
                // Calculate total frontend side for display
                state.totalPrice = state.cartItems.reduce((acc, item) => acc + (item.productId.price * item.quantity), 0);
            })
            .addCase(fetchCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Add to Cart
            .addCase(addToCart.fulfilled, (state, action) => {
                state.loading = false;
                state.cartItems = action.payload.items || [];
                state.totalPrice = state.cartItems.reduce((acc, item) => acc + (item.productId.price * item.quantity), 0);
            })
            // Remove from Cart
            .addCase(removeFromCart.fulfilled, (state, action) => {
                state.loading = false;
                state.cartItems = action.payload.items || [];
                state.totalPrice = state.cartItems.reduce((acc, item) => acc + (item.productId.price * item.quantity), 0);
            })
            // Clear Cart
            .addCase(clearCart.fulfilled, (state) => {
                state.loading = false;
                state.cartItems = [];
                state.totalPrice = 0;
            });
    },
});

export const { resetCart } = cartSlice.actions;
export default cartSlice.reducer;
