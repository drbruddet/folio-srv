import AuthController from '../controllers/auth.controller';
import { API_PATH } from '../config/constants';

const AuthRoute = (app) => {
  app.post(`/${API_PATH}/signup`, AuthController.signup);

  app.post(`/${API_PATH}/signin`, AuthController.signin);

  app.post(`/${API_PATH}/signout`, AuthController.signout);

  app.post(`/${API_PATH}/refreshtoken`, AuthController.refreshToken);

  app.get(`/${API_PATH}/confirm/:token`, AuthController.verifyUser);

  // Ask the backend to send the email with new password link
  app.post(`/${API_PATH}/forgot-password`, AuthController.forgotPassword);

  // Called by frontend, to reset the password
  app.post(`/${API_PATH}/reset-password`, AuthController.resetPassword);
};

export default AuthRoute;
