import MarkdownIt from 'markdown-it';

const md = new MarkdownIt();

export const parseMarkdownToJson = (text, mode = 'sections') => {
    const tokens = md.parse(text, {});

    if (mode === 'ast') {
        return tokens;
    }

    if (mode === 'sections') {
        return parseSections(tokens);
    }

    return { error: 'Invalid mode' };
};

const parseSections = (tokens) => {
    const sections = {};
    let currentKey = 'Introduction';

    // We will store an array of "blocks" for the current section.
    // Each block is either { type: 'text', content: '...' } or { type: 'table', content: [...] }
    // At the end, we simplify: if 1 block, return content. If mixed, return array of contents.
    let currentBlocks = [];
    let currentTextBlock = "";

    const flushTextBlock = () => {
        if (currentTextBlock.trim()) {
            currentBlocks.push(currentTextBlock.trim());
            currentTextBlock = "";
        }
    };

    const flushSection = (key) => {
        flushTextBlock();
        if (currentBlocks.length === 0) {
            // Do nothing or Empty string? Let's say empty string.
            if (!sections[key]) sections[key] = "";
        } else if (currentBlocks.length === 1) {
            sections[key] = currentBlocks[0];
        } else {
            sections[key] = currentBlocks;
        }
        currentBlocks = [];
    };

    let i = 0;
    while (i < tokens.length) {
        const token = tokens[i];

        if (token.type === 'heading_open') {
            // Finish previous section
            flushSection(currentKey);

            // Find new key
            if (tokens[i + 1] && tokens[i + 1].type === 'inline') {
                currentKey = tokens[i + 1].content.trim();
                i += 2;
            } else {
                currentKey = `Section ${i}`; // Fallback
            }
        } else if (token.type === 'table_open') {
            flushTextBlock(); // Push any preceding text
            const { tableData, newIndex } = parsTable(tokens, i);
            currentBlocks.push(tableData);
            i = newIndex;
        } else if (token.type === 'inline' || token.type === 'fence' || token.type === 'code_block' || token.type === 'text') {
            if (token.content && token.content.trim()) {
                currentTextBlock += (currentTextBlock ? '\n' : '') + token.content.trim();
            }
        }
        i++;
    }

    // Capture the last section
    flushSection(currentKey);

    return sections;
};

const parsTable = (tokens, startIndex) => {
    const headers = [];
    const rows = [];
    let i = startIndex + 1;
    let inHead = false;
    let currentRow = {};
    let colIndex = 0;

    while (i < tokens.length) {
        const token = tokens[i];

        if (token.type === 'table_close') {
            return { tableData: rows, newIndex: i };
        }

        if (token.type === 'thead_open') {
            inHead = true;
        } else if (token.type === 'thead_close') {
            inHead = false;
        } else if (token.type === 'tr_open') {
            colIndex = 0;
            if (!inHead) currentRow = {};
        } else if (token.type === 'tr_close') {
            if (!inHead && Object.keys(currentRow).length > 0) {
                rows.push(currentRow);
            }
        } else if (token.type === 'th_open') {
            if (tokens[i + 1] && tokens[i + 1].type === 'inline') {
                headers.push(tokens[i + 1].content.trim());
            }
        } else if (token.type === 'td_open') {
            if (tokens[i + 1] && tokens[i + 1].type === 'inline') {
                const content = tokens[i + 1].content.trim();
                const header = headers[colIndex] || `col_${colIndex}`;
                currentRow[header] = content;
            } else {
                const header = headers[colIndex] || `col_${colIndex}`;
                currentRow[header] = "";
            }
            colIndex++;
        }

        i++;
    }

    return { tableData: rows, newIndex: i };
};
