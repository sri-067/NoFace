const spamKeywords = ['spam', 'buy now', 'click here', 'free money', 'winner', 'congratulations'];

const detectSpam = (content) => {
  const lowerContent = content.toLowerCase();
  
  // Check for spam keywords
  const hasSpamKeywords = spamKeywords.some(keyword => lowerContent.includes(keyword));
  
  // Check for excessive caps
  const capsRatio = (content.match(/[A-Z]/g) || []).length / content.length;
  const excessiveCaps = capsRatio > 0.5 && content.length > 10;
  
  // Check for repeated characters
  const repeatedChars = /(.)\1{4,}/.test(content);
  
  // Check for excessive links
  const linkCount = (content.match(/https?:\/\//g) || []).length;
  const excessiveLinks = linkCount > 2;
  
  return hasSpamKeywords || excessiveCaps || repeatedChars || excessiveLinks;
};

module.exports = { detectSpam };
