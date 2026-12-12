
import React from 'react'
import instagram from './assets/images.png'
import { useNavigate, useLocation } from 'react-router-dom'

function Sidebar() {

  const navigate = useNavigate()
  const location = useLocation()

  const menuItems = [
    { name: 'Home', icon: 'bi-house-door', path: '/' },
    { name: 'Search', icon: 'bi-search', path: '/search' },
    { name: 'Explore', icon: 'bi-compass', path: '/explore' },
    { name: 'Reels', icon: 'bi-play-btn', path: '/reels' },
    { name: 'Messages', icon: 'bi-chat-dots', path: '/messages' },
    { name: 'Notifications', icon: 'bi-heart', path: '/notifications' },
    { name: 'Create', icon: 'bi-plus-square', path: '/create' },
    { name: 'Profile', icon: 'bi-person-circle', path: '/profile' }
  ]

  return (

    <div className="sidebar">

      {/* Instagram Logo */}
      <img
        className="logo-text"
        src={instagram}
        alt="Instagram"
        onClick={() => navigate('/')}
        style={{ cursor: 'pointer' }}
      />

      {/* Main Menu */}
      <div className="sidebar-menu">

        {menuItems.map((item) => (

          <div
            key={item.name}
            className={`sidebar-item ${location.pathname === item.path ? 'active' : ''
              }`}
            onClick={() => navigate(item.path)}
          >

            <i className={`bi ${item.icon}`}></i>

            <span>{item.name}</span>

          </div>

        ))}

      </div>

      {/* Bottom Menu */}
      <div className="sidebar-bottom">

        <div
          className={`sidebar-item ${location.pathname === '/threads' ? 'active' : ''
            }`}
          onClick={() => navigate('/threads')}
        >
          <i className="bi bi-threads"></i>
          <span>Threads</span>
        </div>

        <div
          className={`sidebar-item ${location.pathname === '/more' ? 'active' : ''
            }`}
          onClick={() => navigate('/more')}
        >
          <i className="bi bi-list"></i>
          <span>More</span>
        </div>

      </div>

    </div>
  )
}

export default Sidebar
