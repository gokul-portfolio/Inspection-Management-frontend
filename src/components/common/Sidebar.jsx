import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'
import { FaSignOutAlt, FaChevronLeft, FaChevronRight } from 'react-icons/fa'

import { adminMenu, userMenu } from './sidebarMenuConfig'
import Logo from '../../assets/images/tasktick.webp'

/* ================= SIDEBAR ================= */

const Sidebar = ({ isOpen, toggleSidebar, role = 'user' }) => {
  const menuItems = role === 'admin' ? adminMenu : userMenu
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      
      {/* HEADER */}
      <div className='sidebar-header'>
        {isOpen && <h3 className='brand-name'> 
          <img src={Logo} className='me-2 sidebar-logo' alt="" />
           Audit & Inspect</h3>}
        <button className='collapse-btn' onClick={toggleSidebar}>
          {isOpen ? <FaChevronLeft /> : <FaChevronRight />}
        </button>
      </div>

      {/* MENU */}
      <ul className='sidebar-menu'>
        {menuItems.map((section, index) => (
          <div key={index} className='menu-section'>

            {/* SECTION TITLE */}
            {isOpen && (
              <p className='section-title'>{section.section}</p>
            )}

            {/* ITEMS */}
            {section.items.map((item, i) => {
              const Icon = item.icon

              return (
                <li key={i}>
                  <NavLink
                    to={item.path}
                    end={item.end}
                    className={({ isActive }) =>
                      `menu-item ${isActive ? 'active' : ''}`
                    }
                  >
                    <Icon className='menu-icon' />
                    {isOpen && <span>{item.label}</span>}
                  </NavLink>
                </li>
              )
            })}
          </div>
        ))}
      </ul>

      {/* FOOTER */}
      <div className='sidebar-footer' onClick={handleLogout}>
        <FaSignOutAlt />
        {isOpen && <span>Logout</span>}
      </div>
    </aside>
  )
}

export default Sidebar