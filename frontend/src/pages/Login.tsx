import { useState } from 'react'
import { useAuthStore } from '@store/authStore'

const Login = () => {
  const [isRegisterMode, setIsRegisterMode] = useState(false)

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [error, setError] = useState('')

  const { login, register, loading } = useAuthStore()

  const resetFields = () => {
    setUsername('')
    setEmail('')
    setName('')
    setPassword('')
    setPasswordConfirmation('')
    setError('')
  }

  const toggleMode = () => {
    setIsRegisterMode((prev) => !prev)
    resetFields()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (isRegisterMode) {
      if (!username || !email || !name || !password || !passwordConfirmation) {
        setError('Please fill in all fields')
        return
      }
      if (password !== passwordConfirmation) {
        setError('Passwords do not match')
        return
      }
      if (password.length < 8) {
        setError('Password must be at least 8 characters')
        return
      }

      try {
        await register(username, email, password, passwordConfirmation, name)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Registration failed')
      }
    } else {
      if (!username || !password) {
        setError('Please fill in all fields')
        return
      }

      try {
        await login(username, password)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Login failed')
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-2xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-blue-600 mb-2">VlogHub</h1>
            <p className="text-gray-600">Share Your Stories With The World</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-4 bg-red-100 text-red-700 rounded-lg text-sm font-medium">
                {error}
              </div>
            )}

            {isRegisterMode && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="input-field"
                />
              </div>
            )}

            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                className="input-field"
              />
            </div>

            {isRegisterMode && (
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="input-field"
                />
              </div>
            )}

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="input-field"
              />
            </div>

            {isRegisterMode && (
              <div>
                <label htmlFor="passwordConfirmation" className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="passwordConfirmation"
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  placeholder="Confirm your password"
                  className="input-field"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-70 disabled:cursor-not-allowed mt-6"
            >
              {loading
                ? isRegisterMode ? 'Creating account...' : 'Logging in...'
                : isRegisterMode ? 'Create Account' : 'Login'}
            </button>
          </form>

          <p className="text-center text-gray-600 text-sm mt-6">
            {isRegisterMode ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              onClick={toggleMode}
              className="text-blue-600 font-semibold hover:underline"
            >
              {isRegisterMode ? 'Login here' : 'Create one here'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login