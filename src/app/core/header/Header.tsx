import React from 'react';
import { useSettings } from '../../../react/context/SettingsContext';
import './header.component.scss';

interface HeaderProps {
  currentRoute?: string;
}

interface NavLink {
  path: string;
  label: string;
}

const navLinks: NavLink[] = [
  { path: '/newest/1', label: 'new' },
  { path: '/show/1', label: 'show' },
  { path: '/ask/1', label: 'ask' },
  { path: '/jobs/1', label: 'jobs' },
];

function scrollTop(): void {
  window.scrollTo(0, 0);
}

function Header({ currentRoute }: HeaderProps) {
  const { settings, toggleSettings } = useSettings();

  const isActive = (path: string): boolean => {
    if (!currentRoute) {
      return false;
    }
    return currentRoute.startsWith(path.replace(/\/\d+$/, ''));
  };

  return (
    <header>
      <div id="header">
        <a
          className={`home-link${isActive('/news') ? ' active' : ''}`}
          href="/news/1"
          onClick={scrollTop}
        >
          <div className="logo-inner"></div>
          <img className="logo" src="assets/images/logo.svg" alt="Logo" />
        </a>
        <div className="header-text">
          <div className="left">
            <span className="header-nav">
              {navLinks.map((link, index) => (
                <React.Fragment key={link.path}>
                  {index > 0 && ' | '}
                  <a
                    className={isActive(link.path) ? 'active' : undefined}
                    href={link.path}
                    onClick={scrollTop}
                  >
                    {link.label}
                  </a>
                </React.Fragment>
              ))}
            </span>
          </div>
        </div>
        <div className="info">
          <img
            className="settings"
            src="assets/images/cog.svg"
            alt="Settings"
            onClick={toggleSettings}
          />
        </div>
      </div>
      {settings.showSettings && (
        <div className="settings-placeholder">
          {/* Settings panel will be rendered here once migrated */}
        </div>
      )}
    </header>
  );
}

export default Header;
