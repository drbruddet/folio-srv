import ChainController from '../controllers/chain.controller';
import AuthJwt from '../middlewares/authJwt';
import { API_PATH } from '../config/constants';

const ChainRoute = (app) => {
  // ?INFO: Public Route
  app.get(
    `/${API_PATH}/chains`,
    [AuthJwt.verifyToken],
    ChainController.findAll
  );

  // ?INFO: Public Route
  app.get(
    `/${API_PATH}/chains/:id`,
    [AuthJwt.verifyToken],
    ChainController.findById
  );

  // !important SHOULD BE ADMIN
  app.post(
    `/${API_PATH}/admin/chains`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    ChainController.createOne
  );

  // !important SHOULD BE ADMIN
  app.patch(
    `/${API_PATH}/admin/chains/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    ChainController.updateById
  );

  // !important SHOULD BE ADMIN
  app.put(
    `/${API_PATH}/admin/chains/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    ChainController.updateAndReplaceById
  );

  // !important SHOULD BE ADMIN
  app.delete(
    `/${API_PATH}/admin/chains/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    ChainController.deleteById
  );

  // !important SHOULD BE ADMIN
  app.delete(
    `/${API_PATH}/admin/chains`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    ChainController.deleteMany
  );
};

export default ChainRoute;
