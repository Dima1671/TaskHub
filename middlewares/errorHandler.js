const errorHandler = (err, req, res, next) => {
  console.error(`[Error]: ${err.message}`);
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Внутрішня помилка сервера'
  });
};

module.exports = errorHandler;