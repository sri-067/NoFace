const rateLimit = require('express-rate-limit');

// Post rate limiter - 1 post per 10 seconds
const postLimiter = rateLimit({
  windowMs: 10 * 1000,
  max: 1,
  message: { error: 'Too many posts. Please wait 10 seconds.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// Comment rate limiter - 1 comment per 3 seconds
const commentLimiter = rateLimit({
  windowMs: 3 * 1000,
  max: 1,
  message: { error: 'Too many comments. Please wait 3 seconds.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// Like rate limiter - 10 likes per minute
const likeLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { error: 'Too many likes. Please slow down.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// Report rate limiter - 5 reports per minute
const reportLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  message: { error: 'Too many reports. Please wait.' },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = { postLimiter, commentLimiter, likeLimiter, reportLimiter };
