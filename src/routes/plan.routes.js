import PlanController from '../controllers/plan.controller';
import AuthJwt from '../middlewares/authJwt';
import { API_PATH } from '../config/constants';

const PlanRoute = (app) => {
  // ?INFO: Public Route
  app.get(`/${API_PATH}/plans`, PlanController.findAll);

  // ?INFO: Public Route
  app.get(`/${API_PATH}/plans/:id`, PlanController.findById);

  // !important SHOULD BE ADMIN
  app.post(
    `/${API_PATH}/admin/plans`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    PlanController.createOne
  );

  // !important SHOULD BE ADMIN
  app.patch(
    `/${API_PATH}/admin/plans/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    PlanController.updateById
  );

  // !important SHOULD BE ADMIN
  app.put(
    `/${API_PATH}/admin/plans/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    PlanController.updateAndReplaceById
  );

  // !important SHOULD BE ADMIN
  app.delete(
    `/${API_PATH}/admin/plans/:id`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    PlanController.deleteById
  );

  // !important SHOULD BE ADMIN
  app.delete(
    `/${API_PATH}/admin/plans`,
    [AuthJwt.verifyToken, AuthJwt.isAdmin],
    PlanController.deleteMany
  );
};

export default PlanRoute;
