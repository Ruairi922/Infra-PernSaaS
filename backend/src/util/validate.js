// src/util/validate.js
import { z } from 'zod';
export const validate = (schema) => (req, _res, next) => {
  try {
    req.valid = schema.parse({ body: req.body, query: req.query, params: req.params });
    next();
  } catch (e) { e.status = 400; next(e); }
};

// Example schema for login
// src/routes/auth.js (snippet)
const LoginSchema = z.object({ body: z.object({
  email: z.string().email().max(254),
  password: z.string().min(8).max(200),
})});
router.post('/auth/login', validate(LoginSchema), loginHandler);
