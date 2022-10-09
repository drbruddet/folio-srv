import { config } from 'dotenv';

config();

export default {
  secret: process.env.JWT_SECRET,
  salt: process.env.JWT_SALT,
  //jwtExpiration: 3600, // 1 hour
  //jwtRefreshExpiration: 86400, // 24 hours

  jwtExpiration: process.env.JWT_SECRET_EXPIREIN,
  jwtRefreshExpiration: process.env.JWT_REFRESH_EXPIREIN,

  jwt_confirmation_secret: process.env.JWT_CONFIRMATION_SECRET,
  jwt_confirmation_expirein: process.env.JWT_CONFIRMATION_EXPIREIN,

  jwt_forgotpassword_secret: process.env.JWT_FORGOTPASSWORD_SECRET,
  jwt_forgotpassword_expirein: process.env.JWT_FORGOTPASSWORD_EXPIREIN,
};
