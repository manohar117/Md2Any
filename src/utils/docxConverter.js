import MarkdownIt from 'markdown-it';
import HTMLtoDOCX from 'html-to-docx';
import { saveAs } from 'file-saver';

const md = new MarkdownIt({
    html: true,
    linkify: true,
    typographer: true,
});

export const parseMarkdownToHtml = (markdown) => {
    return md.render(markdown);
};

export const exportToDocx = async (markdown, fileName = 'document.docx') => {
    let htmlContent = parseMarkdownToHtml(markdown);

    htmlContent = htmlContent.replace(/<pre><code.*?>([\s\S]*?)<\/code><\/pre>/g, (match, content) => {
        const lines = content.trim().split('\n');
        return lines.map(line => {
            const sanitizedLine = line.replace(/ /g, '\u00A0');
            return `<p style="font-family:'Courier New', monospace; font-size:9pt; line-height:1.0; margin:0; padding:0;">${sanitizedLine}</p>`;
        }).join('');
    });

    htmlContent = htmlContent
        .replace(/<h1>/g, '<h1 style="font-family:Calibri; color:#2E74B5;">')
        .replace(/<h2>/g, '<h2 style="font-family:Calibri; color:#2E74B5;">')
        .replace(/<h3>/g, '<h3 style="font-family:Calibri; color:#2E74B5;">')
        .replace(/<p>/g, '<p style="font-family:Calibri; font-size:11pt; margin-bottom:8pt;">')
        .replace(/<li>/g, '<li style="font-family:Calibri; font-size:11pt;">');

    try {
        const result = await HTMLtoDOCX(`<div>${htmlContent}</div>`, null);

        if (!result) throw new Error('Conversion result is empty');

        const docxBlob = (result instanceof Blob)
            ? result
            : new Blob([result], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });

        saveAs(docxBlob, fileName);
        return true;
    } catch (error) {
        console.error('Export Error:', error);
        throw error;
    }
};
