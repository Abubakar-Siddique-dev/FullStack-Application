const errorMiddleware = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Backend Error Occured";
  const extraDetails = err.extraDetails || "Error from Backend";

  res.status(status).json({ message, extraDetails });
  next(); // Ensure next is called to pass control
};

module.exports = errorMiddleware;



