import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            padding: '3rem 2rem',
            marginTop: 'auto',
            borderTop: '1px solid var(--glass-border)',
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(10px)'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>Unified Markdown Tools</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        © {new Date().getFullYear()} Enterprise Tools. All rights reserved.
                    </span>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem', fontSize: '1.2rem' }}>
                    <span style={{ cursor: 'pointer', opacity: 0.7 }} title="GitHub">🐙</span>
                    <span style={{ cursor: 'pointer', opacity: 0.7 }} title="Twitter">🐦</span>
                    <span style={{ cursor: 'pointer', opacity: 0.7 }} title="LinkedIn">💼</span>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
