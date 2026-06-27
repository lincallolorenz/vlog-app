import { create } from 'zustand'

const API_BASE_URL = 'http://127.0.0.1:8000/api'

export interface User {
  id: number
  username: string
  email: string
  name: string
  bio: string
  avatar: string
}

interface UpdateProfileData {
  name: string
  bio: string
  avatarFile?: File | null
}

interface AuthStore {
  user: User | null
  isAuthenticated: boolean
  loading: boolean
  login: (username: string, password: string) => Promise<void>
  register: (username: string, email: string, password: string, passwordConfirmation: string, name: string) => Promise<void>
  updateProfile: (data: UpdateProfileData) => Promise<void>
  logout: () => void
  setUser: (user: User) => void
}

const getAuthToken = () => localStorage.getItem('authToken')

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  loading: false,

  login: async (username: string, password: string) => {
    set({ loading: true })
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ username, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.errors?.credentials?.[0] || data.message || 'Login failed')
      }

      localStorage.setItem('authToken', data.token)
      set({
        user: data.user,
        isAuthenticated: true,
        loading: false,
      })
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  register: async (username: string, email: string, password: string, passwordConfirmation: string, name: string) => {
    set({ loading: true })
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          username,
          email,
          password,
          password_confirmation: passwordConfirmation,
          name,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        const firstError = data.errors ? Object.values(data.errors)[0] as string[] : null
        throw new Error(firstError?.[0] || data.message || 'Registration failed')
      }

      localStorage.setItem('authToken', data.token)
      set({
        user: data.user,
        isAuthenticated: true,
        loading: false,
      })
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  updateProfile: async ({ name, bio, avatarFile }) => {
    const token = getAuthToken()
    if (!token) {
      throw new Error('Not authenticated')
    }

    set({ loading: true })

    try {
      let response: Response

      if (avatarFile) {
        const formData = new FormData()
        formData.append('name', name)
        formData.append('bio', bio)
        formData.append('avatar', avatarFile)

        response = await fetch(`${API_BASE_URL}/user/profile`, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        })
      } else {
        response = await fetch(`${API_BASE_URL}/user/profile`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ name, bio }),
        })
      }

      const data = await response.json()

      if (!response.ok) {
        const firstError = data.errors ? Object.values(data.errors)[0] as string[] : null
        throw new Error(firstError?.[0] || data.message || 'Failed to update profile')
      }

      set({
        user: data.user,
        loading: false,
      })
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  logout: () => {
    set({
      user: null,
      isAuthenticated: false,
    })
    localStorage.removeItem('authToken')
  },

  setUser: (user: User) => {
    set({ user })
  },
}))