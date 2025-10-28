// Centralized error handler middleware
function errorHandler(err, req, res, next) {
  // If response already sent, delegate
  if (res.headersSent) return next(err)

  const status = err.status || 500
  const payload = {
    error: {
      message: err.message || 'Internal Server Error',
      details: err.details || undefined
    }
  }

  // Avoid leaking stack in production
  if (process.env.NODE_ENV !== 'production' && err.stack) payload.error.stack = err.stack

  res.status(status).json(payload)
}

module.exports = errorHandler
