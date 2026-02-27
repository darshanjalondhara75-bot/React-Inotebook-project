import React from 'react';
import { useTheme } from '../context/theme/ThemeContext';

const ThemeSelector = () => {
  const { theme, changeTheme, themes } = useTheme();

  return (
    <div className="dropdown">
      <button
        className="btn dropdown-toggle d-flex align-items-center gap-2 px-3 py-1"
        type="button"
        id="themeDropdown"
        data-bs-toggle="dropdown"
        aria-expanded="false"
        style={{
          height: '38px',
          backgroundColor: 'var(--accent)',
          color: 'var(--primary)',
          border: '1px solid var(--primary-light)',
          borderRadius: '50px',
        }}
        title={`Current Theme: ${themes.find(t => t.value === theme)?.name}`}
      >
        <div
          className="theme-indicator"
          style={{
            width: '16px',
            height: '16px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary)',
            boxShadow: '0 0 5px rgba(0,0,0,0.2)'
          }}
        />
        <span className="fw-semibold d-none d-sm-inline" style={{ fontSize: '0.85rem' }}>
          {themes.find(t => t.value === theme)?.name}
        </span>
      </button>
      <ul
        className="dropdown-menu shadow-lg border-0 dropdown-menu-end p-3"
        aria-labelledby="themeDropdown"
        style={{
          borderRadius: '20px',
          minWidth: '220px',
          border: '1px solid rgba(0,0,0,0.05)'
        }}
      >
        <div className="d-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
          {themes.map((t) => (
            <li key={t.value} className="list-unstyled">
              <button
                className={`dropdown-item p-0 d-flex flex-column align-items-center justify-content-center ${theme === t.value ? 'active-theme' : ''}`}
                onClick={() => changeTheme(t.value)}
                title={t.name}
                style={{
                  borderRadius: '12px',
                  width: '100%',
                  aspectRatio: '1',
                  backgroundColor: theme === t.value ? 'var(--accent)' : 'transparent',
                  transition: 'all 0.2s ease'
                }}
              >
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: `var(--${t.value === 'light' ? 'gray' : t.value}-bg, var(--primary))`,
                    border: '2px solid white',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}
                />
                <span style={{ fontSize: '0.7rem', marginTop: '4px', fontWeight: '500' }}>{t.name}</span>
              </button>
            </li>
          ))}
        </div>
      </ul>
    </div>
  );
};

export default ThemeSelector;