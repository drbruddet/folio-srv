import AuthJwt from '../middlewares/authJwt';
import UserController from '../controllers/user.controller';
import { API_PATH } from '../config/constants';

const UserRoute = (app) => {
  // !important SHOULD BE ADMIN
  app.get(
    `/${API_PATH}/users`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    UserController.findAll
  );

  // !important SHOULD BE ADMIN
  app.get(
    `/${API_PATH}/users/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    UserController.findById
  );

  // !important SHOULD BE ADMIN
  app.post(
    `/${API_PATH}/users`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    UserController.createOne
  );

  // !important SHOULD BE USER
  app.patch(
    `/${API_PATH}/users/:id`,
    [AuthJwt.verifyToken],
    UserController.updateProfileById
  );

  // !important SHOULD BE ADMIN
  app.put(
    `/${API_PATH}/users/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    UserController.updateAndReplaceById
  );

  // !important SHOULD BE ADMIN
  /*app.delete(
    `/${API_PATH}/users/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    UserController.deleteById
  );*/

  // !important SHOULD BE ADMIN
  app.delete(
    `/${API_PATH}/users/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    UserController.flagDeleteById
  );
};

export default UserRoute;
