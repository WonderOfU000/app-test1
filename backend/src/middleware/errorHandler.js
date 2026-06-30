export default function errorHandler(err, req, res, next) { // eslint-disable-line
  // normalize error
  const status = err.status || 500;
  const response = {
    error: {
      message: err.message || 'Internal Server Error',
    },
  };

  if (process.env.NODE_ENV !== 'production') {
    response.error.stack = err.stack;
  }

  res.status(status).json(response);
}
