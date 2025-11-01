// backend/src/util/error.js
export function notFound(req, res, _next) {
    res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
  }
  
  export function errorHandler(err, req, res, _next) {
    const status = err.status || err.statusCode || 500;
    const body = {
      error: err.publicMessage || err.message || 'Internal server error',
      requestId: req.id,
    };
    // Don’t leak stack in production
    if (process.env.NODE_ENV !== 'production') {
      body.stack = err.stack;
    }
    res.status(status).json(body);
  }
  