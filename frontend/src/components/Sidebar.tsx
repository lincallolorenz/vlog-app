import { Link, useLocation } from 'react-router-dom'
import { useAuthStore } from '@store/authStore'
import NavIcon from '@components/NavIcon'
import homeIcon from '@assets/home.svg'
import writeIcon from '@assets/write.svg'
import accountIcon from '@assets/account.svg'

interface SidebarProps {
  isOpen?: boolean
  onClose?: () => void
}

const Sidebar = ({ isOpen = false, onClose }: SidebarProps) => {
  const location = useLocation()
  const { logout, user } = useAuthStore()

  const isActive = (path: string) => location.pathname === path

  const menuItems = [
    { label: 'Home', path: '/', icon: homeIcon },
    { label: 'Create Post', path: '/create', icon: writeIcon },
    { label: 'Profile', path: '/profile', icon: accountIcon },
  ]

  const handleLogout = () => {
    onClose?.()
    logout()
  }

  return (
    <aside
      className={`fixed md:static inset-y-0 left-0 z-40 w-64 bg-white shadow-lg flex flex-col
        transform transition-transform duration-200 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
    >
      {/* Logo/Brand */}
      <div className="p-4 md:p-6 border-b border-gray-200 flex-shrink-0">
        <h1 className="text-2xl font-bold text-blue-600">VlogHub</h1>
        <p className="text-xs md:text-sm text-gray-500 mt-1">Share Your Stories</p>
      </div>

      {/* User Info */}
      <div className="p-3 md:p-4 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center space-x-3">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="w-10 h-10 rounded-full object-cover flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm text-gray-800 truncate">{user?.name}</p>
            <p className="text-xs text-gray-500 truncate">@{user?.username}</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-3 md:px-4 py-4 md:py-6 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={`flex items-center space-x-3 px-3 md:px-4 py-2 md:py-3 rounded-lg transition-colors duration-200 ${
              isActive(item.path)
                ? 'bg-blue-100 text-blue-600 font-semibold'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <NavIcon src={item.icon} className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm md:text-base">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Logout Button */}
      <div className="p-3 md:p-4 border-t border-gray-200 flex-shrink-0">
        <button
          onClick={handleLogout}
          className="w-full px-3 md:px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200 font-medium text-sm md:text-base"
        >
          Logout
        </button>
      </div>
    </aside>
  )
}

export default Sidebar