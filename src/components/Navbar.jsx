import React from 'react';

const Navbar = ({ theme, toggleTheme, setView, activeView }) => {
    return (
        <nav className="glass-panel" style={{
            margin: '1rem 2rem',
            padding: '0.8rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderRadius: '16px',
            position: 'sticky',
            top: '1rem',
            zIndex: 100,
            backdropFilter: 'blur(20px)',
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)'
        }}>
            <div
                style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', cursor: 'pointer' }}
                onClick={() => setView('home')}
            >
                <span style={{ fontSize: '1.5rem' }}>⚡</span>
                <span style={{ fontWeight: '700', fontSize: '1.2rem', letterSpacing: '-0.02em', color: 'var(--text-main)' }}>
                    MD<span style={{ color: 'var(--primary)' }}>2</span>ANY
                </span>
            </div>

            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', fontSize: '0.9rem', fontWeight: '500' }}>
                <a
                    onClick={() => setView('json')}
                    style={{
                        cursor: 'pointer',
                        color: activeView === 'json' ? 'var(--primary)' : 'var(--text-main)',
                        opacity: activeView === 'json' ? 1 : 0.7,
                        fontWeight: activeView === 'json' ? '700' : '500'
                    }}
                >
                    To JSON
                </a>
                <a
                    onClick={() => setView('docx')}
                    style={{
                        cursor: 'pointer',
                        color: activeView === 'docx' ? 'var(--primary)' : 'var(--text-main)',
                        opacity: activeView === 'docx' ? 1 : 0.7,
                        fontWeight: activeView === 'docx' ? '700' : '500'
                    }}
                >
                    To DOCX
                </a>
            </div>

            <div
                onClick={toggleTheme}
                role="switch"
                aria-checked={theme === 'light'}
                aria-label="Toggle Light/Dark Mode"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleTheme(); } }}
                style={{
                    width: 'var(--switch-width)',
                    height: 'var(--switch-height)',
                    background: 'var(--switch-bg)',
                    borderRadius: '999px',
                    padding: 'var(--switch-padding)',
                    cursor: 'pointer',
                    transition: 'background 0.3s ease',
                    display: 'flex',
                    alignItems: 'center'
                }}
            >
                <div style={{
                    width: 'calc(var(--switch-height) - 2 * var(--switch-padding))',
                    height: 'calc(var(--switch-height) - 2 * var(--switch-padding))',
                    background: 'var(--switch-handle-bg)',
                    borderRadius: '50%',
                    transform: theme === 'light'
                        ? `translateX(calc(var(--switch-width) - var(--switch-height)))`
                        : 'translateX(0)',
                    transition: 'transform 0.3s cubic-bezier(0.4, 0.0, 0.2, 1)',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }} />
            </div>
        </nav>
    );
};

export default Navbar;
