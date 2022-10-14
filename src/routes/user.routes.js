import AuthJwt from '../middlewares/authJwt';
import UserController from '../controllers/user.controller';
import { API_PATH } from '../config/constants';

const UserRoute = (app) => {
  app.get(`/${API_PATH}/all`, UserController.allAccess);

  app.get(`/${API_PATH}/user`, [AuthJwt.verifyToken], UserController.userBoard);

  app.get(
    `/${API_PATH}/admin`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    UserController.adminBoard
  );

  // !important SHOULD BE USER
  app.patch(
    `/${API_PATH}/user/:id`,
    [AuthJwt.verifyToken],
    UserController.updateById
  );
};

export default UserRoute;
