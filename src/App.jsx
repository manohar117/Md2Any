import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import JsonConverterView from './components/JsonConverterView';
import DocxConverterView from './components/DocxConverterView';
import Hero from './components/Hero';
import Footer from './components/Footer';
import './index.css';

const Toast = ({ message }) => (
    <div className="toast animate-fade-in">
        {message}
    </div>
);

function App() {
    const [view, setView] = useState('json'); // 'json' or 'docx'
    const [theme, setTheme] = useState('dark');
    const [toast, setToast] = useState(null);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(null), 3000);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar theme={theme} toggleTheme={toggleTheme} setView={setView} activeView={view} />

            <main className="container animate-fade-in" style={{ paddingBottom: '4rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                {toast && <Toast message={toast} />}

                <Hero />

                {view === 'json' ? (
                    <JsonConverterView showToast={showToast} />
                ) : (
                    <DocxConverterView showToast={showToast} />
                )}
            </main>

            <Footer />
        </div>
    );
}

export default App;
