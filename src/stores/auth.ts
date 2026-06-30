import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../services/api'

export const useAuthStore = defineStore('auth', () => {
    const user = ref(null)
    const token = ref(localStorage.getItem('token') || null)

    async function register(data) {
        const response = await api.post('/register', data)
        user.value = response.data.user
        token.value = response.data.token
        localStorage.setItem('token', token.value)
        return response.data
    }

    async function login(data) {
        const response = await api.post('/login', data)
        user.value = response.data.user
        token.value = response.data.token
        localStorage.setItem('token', token.value)
        return response.data
    }

    async function logout() {
        await api.post('/logout')
        user.value = null
        token.value = null
        localStorage.removeItem('token')
    }

    async function fetchUser() {
        try {
            const response = await api.get('/me')
            user.value = response.data
        } catch {
            user.value = null
            token.value = null
            localStorage.removeItem('token')
        }
    }

    const isAuthenticated = () => !!token.value

    return { user, token, register, login, logout, fetchUser, isAuthenticated }
})