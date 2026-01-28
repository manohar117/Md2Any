import React from 'react';

const Hero = () => {
    return (
        <div style={{ textAlign: 'center', margin: '2rem 0 3rem' }}>
            <h1 className="title-gradient" style={{ fontSize: '3.5rem', marginBottom: '1rem', letterSpacing: '-0.03em' }}>
                Unified Markdown Toolkit.
            </h1>
            <p style={{ fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto 2rem', color: 'var(--text-muted)' }}>
                Convert your markdown to structured JSON or professional DOCX documents instantly. Everything happens in your browser—fast, private, and free.
            </p>
        </div>
    );
};

export default Hero;
