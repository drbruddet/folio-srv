import CoinController from '../controllers/coin.controller';
import AuthJwt from '../middlewares/authJwt';
import { API_PATH } from '../config/constants';

const CoinRoute = (app) => {
  // ?INFO: Public Route
  app.get(`/${API_PATH}/coins`, [AuthJwt.verifyToken], CoinController.findAll);

  // ?INFO: Public Route
  app.get(
    `/${API_PATH}/coins/:id`,
    [AuthJwt.verifyToken],
    CoinController.findById
  );

  // !important SHOULD BE ADMIN
  app.post(
    `/${API_PATH}/admin/coins`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    CoinController.createOne
  );

  // !important SHOULD BE ADMIN
  app.patch(
    `/${API_PATH}/admin/coins/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    CoinController.updateById
  );

  // !important SHOULD BE ADMIN
  app.put(
    `/${API_PATH}/admin/coins/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    CoinController.updateAndReplaceById
  );

  // !important SHOULD BE ADMIN
  app.delete(
    `/${API_PATH}/admin/coins/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    CoinController.deleteById
  );

  // !important SHOULD BE ADMIN
  app.delete(
    `/${API_PATH}/admin/coins`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    CoinController.deleteMany
  );
};

export default CoinRoute;
