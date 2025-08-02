const validateSignUP = (schema) => {
  return async (req, res, next) => {
    try {
      const parseBody = await schema.parseAsync(req.body);
      req.body = parseBody;
      next();
    } catch (err) {
      console.log("Validation Error:", err);
      const message = err.errors[0].message;
      res.status(400).json({ msg: message });
    }
  };
};

const validateLogin = (schema) => {
  return async (req, res, next) => {
    try {
      const parsedBody = await schema.parseAsync(req.body);
      req.body = parsedBody;
      next();
    } catch (err) {
      console.log("Validation Error:", err);
      const message = err.errors[0].message;
      res.status(400).json({ msg: message });
    }
  };
};

module.exports = { validateSignUP, validateLogin };