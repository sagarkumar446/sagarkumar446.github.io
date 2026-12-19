// Turns the light Markdown used in blog posts into blocks:
//   "## Heading"  -> { type: 'h2' }
//   "- item" lines -> { type: 'ul', items }
//   other text separated by blank lines -> { type: 'p' }
// Shared by BlogPostPage (React) and scripts/prerender.mjs (static HTML).
export const toContentBlocks = (content = '') => {
  const blocks = [];
  const chunks = String(content).replace(/\r\n/g, '\n').split(/\n\s*\n/);

  chunks.forEach((chunk) => {
    const lines = chunk.split('\n').map((line) => line.trim()).filter(Boolean);
    if (!lines.length) {
      return;
    }

    if (lines.length === 1 && lines[0].startsWith('## ')) {
      blocks.push({ type: 'h2', text: lines[0].slice(3) });
      return;
    }

    if (lines.every((line) => line.startsWith('- '))) {
      blocks.push({ type: 'ul', items: lines.map((line) => line.slice(2)) });
      return;
    }

    blocks.push({ type: 'p', text: lines.join(' ') });
  });

  return blocks;
};
