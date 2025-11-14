import RoleController from '../controllers/role.controller';
import AuthJwt from '../middlewares/authJwt';
import { API_PATH } from '../config/constants';

const RoleRoute = (app) => {
  // ?INFO: Public Route
  app.get(
    `/${API_PATH}/roles`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    RoleController.findAll
  );

  // ?INFO: Public Route
  app.get(
    `/${API_PATH}/roles/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    RoleController.findById
  );

  // !important SHOULD BE ADMIN
  app.post(
    `/${API_PATH}/roles`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    RoleController.createOne
  );

  // !important SHOULD BE ADMIN
  app.patch(
    `/${API_PATH}/roles/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    RoleController.updateById
  );

  // !important SHOULD BE ADMIN
  app.put(
    `/${API_PATH}/roles/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    RoleController.updateAndReplaceById
  );

  // !important SHOULD BE ADMIN
  app.delete(
    `/${API_PATH}/roles/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    RoleController.deleteById
  );

  // !important SHOULD BE ADMIN
  app.delete(
    `/${API_PATH}/roles`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    RoleController.deleteMany
  );
};

export default RoleRoute;
