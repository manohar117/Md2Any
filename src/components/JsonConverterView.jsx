import React, { useState, useEffect } from 'react';
import { parseMarkdownToJson } from '../utils/jsonConverter';

const JsonConverterView = ({ showToast }) => {
    const [markdown, setMarkdown] = useState('');
    const [fileName, setFileName] = useState('');
    const [jsonOutput, setJsonOutput] = useState(null);
    const [mode, setMode] = useState('sections'); // 'sections' or 'ast'

    useEffect(() => {
        if (markdown) {
            const result = parseMarkdownToJson(markdown, mode);
            setJsonOutput(result);
        } else {
            setJsonOutput(null);
        }
    }, [markdown, mode]);

    const handleDownload = () => {
        if (!jsonOutput) return;
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(jsonOutput, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", (fileName || 'document').replace('.md', '') + '.json');
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
        showToast("Download started!");
    };

    const handleCopy = () => {
        if (!jsonOutput) return;
        navigator.clipboard.writeText(JSON.stringify(jsonOutput, null, 2));
        showToast("JSON copied to clipboard!");
    };

    const handlePaste = async () => {
        try {
            const text = await navigator.clipboard.readText();
            if (text) {
                setMarkdown(text);
                setFileName('pasted-content.md');
                showToast("Content pasted from clipboard!");
            }
        } catch (err) {
            showToast("Failed to read clipboard");
        }
    };

    const handleManualUpload = async (e) => {
        const file = e.target.files[0];
        if (file && file.name.toLowerCase().endsWith('.md')) {
            const text = await file.text();
            setMarkdown(text);
            setFileName(file.name);
            showToast(`Loaded ${file.name}`);
        } else if (file) {
            showToast("❌ Error: Only .md files are supported!");
        }
        e.target.value = null;
    };

    return (
        <div className="glass-panel animate-fade-in" style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, minHeight: '600px' }}>
            <div className="toolbar">
                <div className="toolbar-info">
                    <h2>📄 {fileName || 'Untitled.md'}</h2>
                    <span>{mode === 'sections' ? 'Smart Sections & Tables' : 'Raw AST (Dev Mode)'}</span>
                </div>

                <div className="toolbar-actions">
                    <div className="mode-toggle">
                        <button
                            onClick={() => setMode('sections')}
                            className={`toggle-btn ${mode === 'sections' ? 'active' : ''}`}
                        >
                            Sections
                        </button>
                        <button
                            onClick={() => setMode('ast')}
                            className={`toggle-btn ${mode === 'ast' ? 'active' : ''}`}
                        >
                            AST
                        </button>
                    </div>

                    <div className="action-buttons">
                        <button className="glass-btn icon-btn" onClick={handlePaste}>📋 Paste</button>
                        <button className="glass-btn icon-btn" onClick={handleCopy}>📋 Copy</button>
                        <button className="glass-btn icon-btn" onClick={handleDownload}>⬇️ JSON</button>
                        <button className="glass-btn icon-btn" onClick={() => { setMarkdown(''); setFileName(''); }}>🗑️ Clear</button>
                    </div>
                </div>
            </div>

            <div className="preview-grid">
                <div className="preview-pane">
                    <div className="pane-header">
                        <span>Input Markdown</span>
                        <label className="glass-btn icon-btn" style={{ padding: '0.2rem 0.8rem', fontSize: '0.8rem', cursor: 'pointer' }}>
                            📤 Upload
                            <input type="file" accept=".md" onChange={handleManualUpload} style={{ display: 'none' }} />
                        </label>
                    </div>
                    <textarea
                        value={markdown}
                        onChange={(e) => setMarkdown(e.target.value)}
                        className="code-editor"
                        placeholder="Paste your markdown here..."
                    />
                </div>

                <div className="preview-pane">
                    <div className="pane-header">
                        <span>Output JSON</span>
                    </div>
                    <pre className="code-editor json-output">
                        {jsonOutput ? JSON.stringify(jsonOutput, null, 2) : ''}
                    </pre>
                </div>
            </div>
        </div>
    );
};

export default JsonConverterView;
