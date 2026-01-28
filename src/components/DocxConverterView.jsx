import React, { useState, useEffect } from 'react';
import { parseMarkdownToHtml, exportToDocx } from '../utils/docxConverter';

const DocxConverterView = ({ showToast }) => {
    const [markdown, setMarkdown] = useState('# Welcome to Markdown Plus\n\nStart typing your markdown here...');
    const [html, setHtml] = useState('');
    const [isExporting, setIsExporting] = useState(false);
    const [fileName, setFileName] = useState('document');

    useEffect(() => {
        setHtml(parseMarkdownToHtml(markdown));
    }, [markdown]);

    const handleExport = async () => {
        setIsExporting(true);
        try {
            await exportToDocx(markdown, `${fileName}.docx`);
            showToast("Download started!");
        } catch (error) {
            console.error('Export failed:', error);
            showToast("❌ Export failed!");
        } finally {
            setIsExporting(false);
        }
    };

    const handleFileUpload = async (event) => {
        const file = event.target.files[0];
        if (file && (file.name.endsWith('.md') || file.name.endsWith('.markdown'))) {
            const text = await file.text();
            setMarkdown(text);
            setFileName(file.name.replace(/\.[^/.]+$/, ""));
            showToast(`Loaded ${file.name}`);
        } else if (file) {
            showToast('Please select a valid Markdown file (.md).');
        }
    };

    return (
        <div className="glass-panel animate-fade-in" style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, minHeight: '600px' }}>
            <div className="toolbar">
                <div className="toolbar-info">
                    <h2>📄 {fileName}.docx</h2>
                    <input
                        type="text"
                        value={fileName}
                        onChange={(e) => setFileName(e.target.value)}
                        className="filename-input"
                        style={{ marginLeft: '1rem', width: '150px' }}
                    />
                </div>

                <div className="toolbar-actions">
                    <div className="action-buttons">
                        <label className="glass-btn icon-btn">
                            📤 Upload .md
                            <input type="file" accept=".md" onChange={handleFileUpload} style={{ display: 'none' }} />
                        </label>
                        <button
                            className="glass-btn icon-btn"
                            onClick={handleExport}
                            disabled={isExporting}
                            style={{ background: 'var(--primary)', color: 'white' }}
                        >
                            {isExporting ? 'Exporting...' : '⬇️ Export DOCX'}
                        </button>
                    </div>
                </div>
            </div>

            <div className="preview-grid">
                <div className="preview-pane">
                    <div className="pane-header">
                        <span>EDITOR (MARKDOWN)</span>
                    </div>
                    <textarea
                        value={markdown}
                        onChange={(e) => setMarkdown(e.target.value)}
                        className="code-editor"
                        placeholder="Type your markdown here..."
                    />
                </div>

                <div className="preview-pane">
                    <div className="pane-header">
                        <span>PREVIEW (DOCX LOOK)</span>
                    </div>
                    <div
                        className="preview-area"
                        dangerouslySetInnerHTML={{ __html: html }}
                    />
                </div>
            </div>
        </div>
    );
};

export default DocxConverterView;
