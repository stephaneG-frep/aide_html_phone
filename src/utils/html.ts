export type ValidationLevel = 'error' | 'warning' | 'info';

export type ValidationMessage = {
  type: ValidationLevel;
  message: string;
};

export const defaultHtml = `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ma Page HTML</title>
</head>
<body>
    <h1>Bienvenue dans l editeur HTML</h1>
    <p>Commencez a ecrire votre code ici...</p>
</body>
</html>`;

export const defaultCss = `body {
  font-family: Arial, sans-serif;
  margin: 20px;
  background-color: #fff8e8;
  color: #3d2a05;
}

h1 {
  color: #8f5200;
}`;

export function formatHtml(html: string): string {
  let formatted = '';
  let indent = 0;
  const tab = '    ';
  const selfClosing = ['br', 'hr', 'img', 'input', 'meta', 'link', 'area', 'base', 'col', 'embed', 'param', 'source', 'track', 'wbr'];
  const inlineElements = ['a', 'abbr', 'b', 'bdi', 'bdo', 'cite', 'code', 'data', 'dfn', 'em', 'i', 'kbd', 'mark', 'q', 's', 'samp', 'small', 'span', 'strong', 'sub', 'sup', 'time', 'u', 'var'];
  const tokens = html.match(/<[^>]+>|[^<]+/g) || [];

  for (const token of tokens) {
    const trimmed = token.trim();
    if (!trimmed) {
      continue;
    }

    if (trimmed.startsWith('</')) {
      const tagName = trimmed.match(/<\/([a-z][a-z0-9]*)/i)?.[1]?.toLowerCase() || '';
      if (!inlineElements.includes(tagName)) {
        indent = Math.max(0, indent - 1);
        formatted += tab.repeat(indent) + trimmed + '\n';
      } else {
        formatted = formatted.trimEnd() + trimmed + '\n';
      }
      continue;
    }

    if (trimmed.startsWith('<!--')) {
      formatted += tab.repeat(indent) + trimmed + '\n';
      continue;
    }

    if (trimmed.startsWith('<')) {
      const tagName = trimmed.match(/<([a-z][a-z0-9]*)/i)?.[1]?.toLowerCase() || '';
      const isSelfClosing = selfClosing.includes(tagName) || trimmed.endsWith('/>');
      if (inlineElements.includes(tagName)) {
        formatted = formatted.trimEnd() + trimmed;
      } else {
        formatted += tab.repeat(indent) + trimmed + '\n';
        if (!isSelfClosing) {
          indent += 1;
        }
      }
      continue;
    }

    if (formatted.endsWith('\n')) {
      formatted += tab.repeat(indent) + trimmed + '\n';
    } else {
      formatted = formatted.trimEnd() + trimmed + '\n';
    }
  }

  return formatted.trim();
}

export function buildPreviewDocument(html: string, css: string): string {
  if (html.includes('<head>') && css.trim()) {
    return html.replace('</head>', `<style>${css}</style>\n</head>`);
  }

  if (css.trim()) {
    return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>${css}</style>
</head>
<body>
${html}
</body>
</html>`;
  }

  return html;
}

export function buildExportDocument(html: string, css: string): string {
  return buildPreviewDocument(html, css);
}

export function getValidationMessages(html: string, css: string): ValidationMessage[] {
  const messages: ValidationMessage[] = [];
  const selfClosingTags = ['br', 'hr', 'img', 'input', 'meta', 'link'];

  if (!html.includes('<!DOCTYPE html>')) {
    messages.push({ type: 'warning', message: 'Declaration DOCTYPE manquante. Ajoutez <!DOCTYPE html> au debut.' });
  }

  if (!html.includes('<html')) {
    messages.push({ type: 'error', message: 'Balise <html> manquante.' });
  }

  if (!html.includes('<head>')) {
    messages.push({ type: 'error', message: 'Balise <head> manquante.' });
  }

  if (!html.includes('<body>')) {
    messages.push({ type: 'error', message: 'Balise <body> manquante.' });
  }

  if (!html.includes('</body>')) {
    messages.push({ type: 'error', message: 'Balise de fermeture </body> absente.' });
  }

  if (!html.includes('charset')) {
    messages.push({ type: 'warning', message: 'Charset manquant. Ajoutez <meta charset="UTF-8"> dans le <head>.' });
  }

  if (!html.includes('viewport')) {
    messages.push({ type: 'info', message: 'Viewport manquant. Ajoutez une meta viewport pour le responsive.' });
  }

  if (!html.includes('<title>')) {
    messages.push({ type: 'warning', message: 'Balise <title> manquante dans le <head>.' });
  }

  const images = html.match(/<img[^>]*>/gi) || [];
  images.forEach((img) => {
    if (!img.includes('alt=')) {
      messages.push({ type: 'warning', message: 'Image sans attribut alt. C est important pour l accessibilite.' });
    }
  });

  const links = html.match(/<a[^>]*>/gi) || [];
  links.forEach((link) => {
    if (!link.includes('href=')) {
      messages.push({ type: 'warning', message: 'Lien <a> sans attribut href.' });
    }
  });

  selfClosingTags.forEach((tag) => {
    const closingRegex = new RegExp(`</${tag}>`, 'gi');
    if (closingRegex.test(html)) {
      messages.push({ type: 'info', message: `La balise <${tag}> est auto-fermante et ne devrait pas avoir de fermeture </${tag}>.` });
    }
  });

  const openingTags = html.match(/<([a-z][a-z0-9]*)\b[^>]*>/gi) || [];
  const closingTags = html.match(/<\/([a-z][a-z0-9]*)\s*>/gi) || [];
  const openCount: Record<string, number> = {};
  const closeCount: Record<string, number> = {};

  openingTags.forEach((tag) => {
    const match = tag.match(/<([a-z][a-z0-9]*)/i);
    if (!match) {
      return;
    }

    const tagName = match[1].toLowerCase();
    if (!selfClosingTags.includes(tagName)) {
      openCount[tagName] = (openCount[tagName] || 0) + 1;
    }
  });

  closingTags.forEach((tag) => {
    const match = tag.match(/<\/([a-z][a-z0-9]*)/i);
    if (!match) {
      return;
    }

    const tagName = match[1].toLowerCase();
    closeCount[tagName] = (closeCount[tagName] || 0) + 1;
  });

  Object.keys(openCount).forEach((tag) => {
    if (openCount[tag] !== (closeCount[tag] || 0)) {
      messages.push({
        type: 'error',
        message: `Balise <${tag}> non appariee : ${openCount[tag]} ouvrante(s), ${closeCount[tag] || 0} fermante(s).`,
      });
    }
  });

  Object.keys(closeCount).forEach((tag) => {
    if (!openCount[tag]) {
      messages.push({ type: 'error', message: `Balise fermante </${tag}> sans balise ouvrante correspondante.` });
    }
  });

  if (css.trim() && !html.includes('<head>')) {
    messages.push({ type: 'info', message: 'Le CSS sera injecte automatiquement, mais une balise <head> rendra la structure plus propre.' });
  }

  if ((html.match(/</g) || []).length !== (html.match(/>/g) || []).length) {
    messages.push({ type: 'error', message: 'Le nombre de caracteres < et > ne correspond pas.' });
  }

  return messages;
}
