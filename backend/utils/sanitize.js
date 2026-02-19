const validator = require('validator');

// Toxic words list
const toxicWords = [
  'idiot', 'stupid', 'dumb', 'hate', 'kill', 'die', 'fuck', 'shit', 'bitch', 
  'ass', 'damn', 'hell', 'crap', 'bastard', 'slut', 'whore', 'fag', 'retard'
];

const sanitizeInput = (text) => {
  if (!text) return '';
  
  // Remove HTML tags
  let sanitized = validator.stripLow(text);
  sanitized = validator.escape(sanitized);
  
  // Decode back for display
  sanitized = validator.unescape(sanitized);
  
  // Remove script tags and dangerous content
  sanitized = sanitized.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  sanitized = sanitized.replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '');
  
  return sanitized.trim();
};

const containsToxicContent = (text) => {
  const lowerText = text.toLowerCase();
  return toxicWords.some(word => lowerText.includes(word));
};

const cleanToxicContent = (text) => {
  let cleaned = text;
  toxicWords.forEach(word => {
    const regex = new RegExp(word, 'gi');
    cleaned = cleaned.replace(regex, '*'.repeat(word.length));
  });
  return cleaned;
};

module.exports = { sanitizeInput, containsToxicContent, cleanToxicContent };
