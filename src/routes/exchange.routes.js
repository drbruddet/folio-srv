import ExchangeController from '../controllers/exchange.controller';
import AuthJwt from '../middlewares/authJwt';
import { API_PATH } from '../config/constants';

const ExchangeRoute = (app) => {
  // ?INFO: Public Route
  app.get(`/${API_PATH}/exchanges`, ExchangeController.findAll);

  // ?INFO: Public Route
  app.get(`/${API_PATH}/exchanges/:id`, ExchangeController.findById);

  // !important SHOULD BE ADMIN
  app.post(
    `/${API_PATH}/admin/exchanges`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    ExchangeController.createOne
  );

  // !important SHOULD BE ADMIN
  app.patch(
    `/${API_PATH}/admin/exchanges/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    ExchangeController.updateById
  );

  // !important SHOULD BE ADMIN
  app.put(
    `/${API_PATH}/admin/exchanges/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    ExchangeController.updateAndReplaceById
  );

  // !important SHOULD BE ADMIN
  app.delete(
    `/${API_PATH}/admin/exchanges/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    ExchangeController.deleteById
  );

  // !important SHOULD BE ADMIN
  app.delete(
    `/${API_PATH}/admin/exchanges`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    ExchangeController.deleteMany
  );

  // ?INFO: Public Route
  app.get(
    `/${API_PATH}/exchangestypes`,
    [AuthJwt.verifyToken],
    ExchangeController.getTypes
  );

  // ?INFO: Public Route
  app.get(
    `/${API_PATH}/exchangeschains`,
    [AuthJwt.verifyToken],
    ExchangeController.getChainTypes
  );
};

export default ExchangeRoute;
