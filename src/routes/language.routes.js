import LanguageController from '../controllers/language.controller';
import AuthJwt from '../middlewares/authJwt';
import { API_PATH } from '../config/constants';

const LanguageRoute = (app) => {
  // ?INFO: Public Route
  app.get(`/${API_PATH}/languages`, LanguageController.findAll);

  // ?INFO: Public Route
  app.get(`/${API_PATH}/languages/:id`, LanguageController.findById);

  // !important SHOULD BE ADMIN
  app.post(
    `/${API_PATH}/admin/languages`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    LanguageController.createOne
  );

  // !important SHOULD BE ADMIN
  app.patch(
    `/${API_PATH}/admin/languages/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    LanguageController.updateById
  );

  // !important SHOULD BE ADMIN
  app.put(
    `/${API_PATH}/admin/languages/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    LanguageController.updateAndReplaceById
  );

  // !important SHOULD BE ADMIN
  app.delete(
    `/${API_PATH}/admin/languages/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    LanguageController.deleteById
  );

  // !important SHOULD BE ADMIN
  app.delete(
    `/${API_PATH}/admin/languages`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    LanguageController.deleteMany
  );
};

export default LanguageRoute;
