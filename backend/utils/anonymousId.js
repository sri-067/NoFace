const generateAnonymousId = () => {
  return `Ghost_${Math.floor(1000 + Math.random() * 9000)}`;
};

module.exports = { generateAnonymousId };
