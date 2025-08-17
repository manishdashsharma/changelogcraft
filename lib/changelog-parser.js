import matter from 'gray-matter';

export function parseChangelogContent(content) {
  // Split content into sections
  const sections = content.split(/\n## /).filter(section => section.trim());
  
  // Extract version and date from the first section (title)
  const titleMatch = sections[0].match(/# Release Notes – v(\d+\.\d+\.\d+) \((\d{4}-\d{2}-\d{2})\)/);
  const version = titleMatch ? titleMatch[1] : 'Unknown';
  const date = titleMatch ? titleMatch[2] : 'Unknown';
  
  // Parse highlights section
  const highlightsMatch = content.match(/## ✨ Highlights\n_(.*?)_/s);
  const highlights = highlightsMatch ? highlightsMatch[1].trim() : '';
  
  // Parse each section
  const parsedSections = [];
  
  const sectionRegex = /(?:^|\n)## (.+)\n([\s\S]*?)(?=\n## |$)/g;
  let match;
  
  while ((match = sectionRegex.exec(content)) !== null) {
    const title = match[1].trim();
    const content = match[2].trim();
    
    // Skip highlights section as it's handled separately
    if (title.includes('Highlights')) continue;
    
    // Parse items from the section
    const items = content
      .split('\n')
      .filter(line => line.trim().startsWith('-'))
      .map(line => line.replace(/^-\s*/, '').trim())
      .filter(item => item && item !== '…');
    
    if (items.length > 0) {
      parsedSections.push({
        title,
        emoji: extractEmoji(title),
        items
      });
    }
  }
  
  // Parse screenshots section
  const screenshotsMatch = content.match(/## 📸 Screenshots\n([\s\S]*?)(?=\n## |---|\n\n|$)/);
  const screenshots = [];
  
  if (screenshotsMatch) {
    const screenshotContent = screenshotsMatch[1];
    const imageRegex = /!\[(.*?)\]\((.*?)\)\s*\n\*(.*?)\*/g;
    let imgMatch;
    
    while ((imgMatch = imageRegex.exec(screenshotContent)) !== null) {
      screenshots.push({
        alt: imgMatch[1],
        src: imgMatch[2],
        caption: imgMatch[3]
      });
    }
  }
  
  // Parse links section
  const linksMatch = content.match(/## 🔗 Links\n([\s\S]*?)$/);
  const links = [];
  
  if (linksMatch) {
    const linkContent = linksMatch[1];
    const linkRegex = /- \[(.*?)\]\((.*?)\)/g;
    let linkMatch;
    
    while ((linkMatch = linkRegex.exec(linkContent)) !== null) {
      links.push({
        text: linkMatch[1],
        url: linkMatch[2]
      });
    }
  }
  
  return {
    version,
    date,
    highlights,
    sections: parsedSections,
    screenshots,
    links
  };
}

function extractEmoji(title) {
  const emojiMatch = title.match(/([^\w\s])/);
  return emojiMatch ? emojiMatch[1] : '📝';
}

export function getCategoryVariant(title) {
  const lower = title.toLowerCase();
  
  if (lower.includes('security') || lower.includes('login')) return 'destructive';
  if (lower.includes('improvements') || lower.includes('enhancement')) return 'success';
  if (lower.includes('fixes') || lower.includes('bug')) return 'warning';
  if (lower.includes('email') || lower.includes('verification')) return 'info';
  if (lower.includes('device') || lower.includes('management')) return 'secondary';
  if (lower.includes('heads-up') || lower.includes('warning')) return 'warning';
  
  return 'default';
}