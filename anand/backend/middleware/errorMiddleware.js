// Convert known request and database errors into consistent JSON responses.
const errorMiddleware = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error.code === 11000) {
    return res.status(409).json({ message: 'A user with this email already exists.' });
  }

  if (error.name === 'ValidationError') {
    const details = Object.values(error.errors).map((validationError) => validationError.message);
    return res.status(400).json({ message: 'Validation failed.', errors: details });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid value provided.' });
  }

  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ message: 'Invalid JSON request body.' });
  }

  console.error(error);
  return res.status(500).json({ message: 'Internal server error.' });
};

module.exports = errorMiddleware;
