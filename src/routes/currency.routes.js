import CurrencyController from '../controllers/currency.controller';
import AuthJwt from '../middlewares/authJwt';
import { API_PATH } from '../config/constants';

const CurrencyRoute = (app) => {
  // ?INFO: Public Route
  app.get(`/${API_PATH}/currencies`, CurrencyController.findAll);

  // ?INFO: Public Route
  app.get(`/${API_PATH}/currencies/:id`, CurrencyController.findById);

  // !important SHOULD BE ADMIN
  app.post(
    `/${API_PATH}/admin/currencies`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    CurrencyController.createOne
  );

  // !important SHOULD BE ADMIN
  app.patch(
    `/${API_PATH}/admin/currencies/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    CurrencyController.updateById
  );

  // !important SHOULD BE ADMIN
  app.put(
    `/${API_PATH}/admin/currencies/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    CurrencyController.updateAndReplaceById
  );

  // !important SHOULD BE ADMIN
  app.delete(
    `/${API_PATH}/admin/currencies/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    CurrencyController.deleteById
  );

  // !important SHOULD BE ADMIN
  app.delete(
    `/${API_PATH}/admin/currencies`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    CurrencyController.deleteMany
  );
};

export default CurrencyRoute;
