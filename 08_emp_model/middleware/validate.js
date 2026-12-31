

import HttpError from "./HttpError.js";

const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return next(
        new HttpError(400, result.error.message)
      );
    }

    req.body = result.data;
    next();
  };
};

export default validate;
