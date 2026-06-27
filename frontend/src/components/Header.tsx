import { useLocation } from 'react-router-dom'

interface HeaderProps {
  onMenuClick?: () => void
}

const Header = ({ onMenuClick }: HeaderProps) => {
  const location = useLocation()

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/':
        return 'Home'
      case '/create':
        return 'Create New Post'
      case '/profile':
        return 'My Profile'
      default:
        return 'VlogHub'
    }
  }

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 w-full flex-shrink-0">
      <div className="px-4 md:px-6 py-3 md:py-4 flex items-center gap-3 w-full">
        {/* Hamburger button — only visible below the md breakpoint */}
        <button
          onClick={onMenuClick}
          className="md:hidden p-1 -ml-1 text-gray-600 hover:text-gray-900 flex-shrink-0"
          aria-label="Open menu"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h2 className="text-lg md:text-2xl font-bold text-gray-800 truncate">{getPageTitle()}</h2>
      </div>
    </header>
  )
}

export default Header