import { config } from 'dotenv';

config();

export default {
  secret: process.env.JWT_SECRET,
  salt: process.env.JWT_SALT,

  // For session token expiration
  jwtExpiration: process.env.JWT_SECRET_EXPIREIN,
  jwtRefreshExpiration: process.env.JWT_REFRESH_EXPIREIN,
  // For Account Confirmation Link (Email)
  jwt_confirmation_secret: process.env.JWT_CONFIRMATION_SECRET,
  jwt_confirmation_expirein: process.env.JWT_CONFIRMATION_EXPIREIN,
  // For Reset Password expiration Link (Email)
  jwt_forgotpassword_secret: process.env.JWT_FORGOTPASSWORD_SECRET,
  jwt_forgotpassword_expirein: process.env.JWT_FORGOTPASSWORD_EXPIREIN,
};
