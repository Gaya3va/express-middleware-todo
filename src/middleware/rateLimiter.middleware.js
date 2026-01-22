let requestCounts = {};
const LIMIT = 15;
const TIME = 60 * 1000;

const rateLimiterMiddleware = (req, res, next) => {
  const ip = req.ip;
  const now = Date.now();

  if (!requestCounts[ip]) {
    requestCounts[ip] = { count: 1, startTime: now };
    return next();
  }

  if (now - requestCounts[ip].startTime < TIME) {
    if (requestCounts[ip].count >= LIMIT) {
      return res.status(429).json({
        error: "Too many requests, please try again later"
      });
    }
    requestCounts[ip].count++;
    next();
  } else {
    requestCounts[ip] = { count: 1, startTime: now };
    next();
  }
};

module.exports = rateLimiterMiddleware;
