import { useState, useEffect } from 'react';

function Header() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isDisabled, setIsDisabled] = useState(true); // Added disabled state

  // Apply theme when component mounts or when darkMode changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute('data-bs-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-bs-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Check for saved theme preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    if (isDisabled) return; // Disable theme toggle
    setDarkMode(!darkMode);
  };

  const toggleDropdown = (dropdownName) => {
    if (isDisabled) return; // Disable dropdown toggles
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
  };

  // Modified click handler that respects disabled state
  const handleClick = (e, callback) => {
    e.preventDefault();
    if (!isDisabled) {
      callback();
    }
  };

  const appsDropdownItems = [
    { icon: 'ph-duotone ph-envelope', label: 'Email', href: '#' },
    { icon: 'ph-duotone ph-calendar', label: 'Calendar', href: '#' },
    { icon: 'ph-duotone ph-note', label: 'Tasks', href: '#' },
    { icon: 'ph-duotone ph-chat-circle', label: 'Chat', href: '#' },
  ];

  const quickMenuItems = [
    { icon: 'ph-duotone ph-user', label: 'Profile', href: '#' },
    { icon: 'ph-duotone ph-credit-card', label: 'Billing', href: '#' },
    { icon: 'ph-duotone ph-lock-key', label: 'Security', href: '#' },
    { icon: 'ph-duotone ph-gear', label: 'Settings', href: '#' },
  ];

  const userMenuItems = [
    { icon: 'ph-duotone ph-user', label: 'My Profile', href: '#' },
    { icon: 'ph-duotone ph-envelope', label: 'Messages', href: '#' },
    { icon: 'ph-duotone ph-bell', label: 'Notifications', href: '#' },
    { icon: 'ph-duotone ph-sign-out', label: 'Logout', href: '#' },
  ];

  return (
    <header className="pc-header" style={isDisabled ? { pointerEvents: 'none', opacity: 0.7 } : {}}>
      <div className="header-wrapper d-flex justify-content-between align-items-center">
        {/* Left side - Menu toggle and search */}
        <div className="me-auto pc-mob-drp">
          <ul className="list-unstyled d-flex align-items-center mb-0">
            <li className="pc-h-item pc-sidebar-collapse">
              <a 
                href="#" 
                className="pc-head-link ms-0" 
                id="sidebar-hide"
                onClick={(e) => handleClick(e, () => {})}
              >
                <i className="ti ti-menu-2" />
              </a>
            </li>
            <li className="pc-h-item d-none d-md-inline-flex ms-3">
              <form className="form-search position-relative">
                <i className="ph-duotone ph-magnifying-glass icon-search" />
                <input 
                  type="search" 
                  className="form-control" 
                  placeholder="Search..." 
                  aria-label="Search"
                  disabled={isDisabled}
                />
              </form>
            </li>
          </ul>
        </div>
    
        {/* Right side - All icons in a compact row */}
        <div className="ms-auto">
          <ul className="list-unstyled d-flex align-items-center mb-0 gap-2 gap-md-3">
            <li className={`dropdown pc-h-item ${activeDropdown === 'user' ? 'show' : ''}`}>
              <a 
                className="pc-head-link dropdown-toggle arrow-none" 
                href="#" 
                role="button" 
                onClick={(e) => handleClick(e, () => toggleDropdown('user'))}
                aria-expanded={activeDropdown === 'user'}
              >
                <img 
                  src="/lightable/images/avatar-1.jpg" 
                  alt="user-image" 
                  className="user-avtar rounded-circle" 
                  width="32" 
                  height="32"
                />
              </a>
              <div className={`dropdown-menu dropdown-user dropdown-menu-end p-0 ${activeDropdown === 'user' ? 'show' : ''}`}>
                <div className="dropdown-header">
                  <h5>Mann Gandhi</h5>
                  <small>Administrator</small>
                </div>
                <div className="dropdown-body">
                  {userMenuItems.map((item, index) => (
                    <a 
                      key={index} 
                      className="dropdown-item" 
                      href={item.href}
                      onClick={(e) => handleClick(e, () => {})}
                    >
                      <i className={item.icon} />
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </li>
            
            {/* Messages - Fixed position */}
            <li className={`dropdown pc-h-item position-relative ${activeDropdown === 'messages' ? 'show' : ''}`}>
              <a 
                className="pc-head-link dropdown-toggle arrow-none" 
                href="#" 
                role="button" 
                onClick={(e) => handleClick(e, () => toggleDropdown('messages'))}
                aria-expanded={activeDropdown === 'messages'}
              >
                <i className="ph-duotone ph-chat-circle-dots fs-5" />
                <span className="badge bg-success pc-h-badge">4</span>
              </a>
              <div className={`dropdown-menu dropdown-message dropdown-menu-end p-0 ${activeDropdown === 'messages' ? 'show' : ''}`}>
                <div className="dropdown-header">
                  <h5>Messages</h5>
                  <a 
                    href="#" 
                    className="text-muted"
                    onClick={(e) => handleClick(e, () => {})}
                  >
                    Mark all as read
                  </a>
                </div>
                <div className="dropdown-body">
                  <a 
                    href="#" 
                    className="dropdown-item unread"
                    onClick={(e) => handleClick(e, () => {})}
                  >
                    <img src="/lightable/images/avatar-2.jpg" alt="user" className="avatar" />
                    <div>
                      <p>Meeting today at 3pm</p>
                      <small>John Doe <span>Today 2:30pm</span></small>
                    </div>
                  </a>
                  <a 
                    href="#" 
                    className="dropdown-item"
                    onClick={(e) => handleClick(e, () => {})}
                  >
                    <img src="/lightable/images/avatar-3.jpg" alt="user" className="avatar" />
                    <div>
                      <p>Project status update</p>
                      <small>Jane Smith <span>Yesterday</span></small>
                    </div>
                  </a>
                </div>
                <div className="dropdown-footer">
                  <a 
                    href="#"
                    onClick={(e) => handleClick(e, () => {})}
                  >
                    View all messages
                  </a>
                </div>
              </div>
            </li>
    
            {/* Other icons in the middle */}
            <div className="d-flex align-items-center gap-2 gap-md-3">
              <li className={`dropdown pc-h-item position-relative ${activeDropdown === 'notifications' ? 'show' : ''}`}>
                <a 
                  className="pc-head-link dropdown-toggle arrow-none" 
                  href="#" 
                  role="button" 
                  onClick={(e) => handleClick(e, () => toggleDropdown('notifications'))}
                  aria-expanded={activeDropdown === 'notifications'}
                >
                  <i className="ph-duotone ph-bell fs-5" />
                  <span className="badge bg-danger pc-h-badge">3</span>
                </a>
                <div className={`dropdown-menu dropdown-notification dropdown-menu-end p-0 ${activeDropdown === 'notifications' ? 'show' : ''}`}>
                  <div className="dropdown-header">
                    <h5>Notifications</h5>
                    <a 
                      href="#" 
                      className="text-muted"
                      onClick={(e) => handleClick(e, () => {})}
                    >
                      Clear all
                    </a>
                  </div>
                  <div className="dropdown-body">
                    <a 
                      href="#" 
                      className="dropdown-item"
                      onClick={(e) => handleClick(e, () => {})}
                    >
                      <i className="ph-duotone ph-user-circle text-primary" />
                      <div>
                        <p>New user registered</p>
                        <small>2 min ago</small>
                      </div>
                    </a>
                    <a 
                      href="#" 
                      className="dropdown-item"
                      onClick={(e) => handleClick(e, () => {})}
                    >
                      <i className="ph-duotone ph-device-mobile-camera text-warning" />
                      <div>
                        <p>New device added</p>
                        <small>1 hour ago</small>
                      </div>
                    </a>
                    <a 
                      href="#" 
                      className="dropdown-item"
                      onClick={(e) => handleClick(e, () => {})}
                    >
                      <i className="ph-duotone ph-shopping-cart text-success" />
                      <div>
                        <p>New order received</p>
                        <small>3 hours ago</small>
                      </div>
                    </a>
                  </div>
                  <div className="dropdown-footer">
                    <a 
                      href="#"
                      onClick={(e) => handleClick(e, () => {})}
                    >
                      View all notifications
                    </a>
                  </div>
                </div>
              </li>
              
              {/* Apps dropdown */}
              <li className={`dropdown pc-h-item ${activeDropdown === 'apps' ? 'show' : ''}`}>
                <a 
                  className="pc-head-link dropdown-toggle arrow-none" 
                  href="#" 
                  role="button" 
                  onClick={(e) => handleClick(e, () => toggleDropdown('apps'))}
                  aria-expanded={activeDropdown === 'apps'}
                >
                  <i className="ph-duotone ph-app-window fs-5" />
                </a>
                <div className={`dropdown-menu dropdown-menu-end p-0 ${activeDropdown === 'apps' ? 'show' : ''}`}>
                  <div className="app-grid">
                    {appsDropdownItems.map((item, index) => (
                      <a 
                        key={index} 
                        className="dropdown-item app-item" 
                        href={item.href}
                        onClick={(e) => handleClick(e, () => {})}
                      >
                        <i className={item.icon} />
                        <span>{item.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </li>
    
              {/* Quick menu */}
              <li className={`dropdown pc-h-item ${activeDropdown === 'quickmenu' ? 'show' : ''}`}>
                <a 
                  className="pc-head-link dropdown-toggle arrow-none" 
                  href="#" 
                  role="button" 
                  onClick={(e) => handleClick(e, () => toggleDropdown('quickmenu'))}
                  aria-expanded={activeDropdown === 'quickmenu'}
                >
                  <i className="ph-duotone ph-equalizer fs-5" />
                </a>
                <div className={`dropdown-menu dropdown-menu-end p-0 ${activeDropdown === 'quickmenu' ? 'show' : ''}`}>
                  {quickMenuItems.map((item, index) => (
                    <a 
                      key={index} 
                      className="dropdown-item" 
                      href={item.href}
                      onClick={(e) => handleClick(e, () => {})}
                    >
                      <i className={item.icon} />
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              </li>
            </div>
            
            {/* Theme toggle */}
            <li className="pc-h-item">
              <a 
                className="pc-head-link" 
                href="#" 
                role="button"
                onClick={(e) => handleClick(e, toggleTheme)}
                aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                <i className={darkMode ? "ph-duotone ph-moon fs-5" : "ph-duotone ph-sun-dim fs-5"} />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}

export default Header;