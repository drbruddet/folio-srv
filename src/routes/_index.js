import AuthRoute from './auth.routes.js';
import UserRoute from './user.routes.js';
import CurrencyRoute from './currency.routes';
import LanguageRoute from './language.routes';
import ExchangeRoute from './exchange.routes';
import PlanRoute from './plan.routes';
import CoinRoute from './coin.routes';
import ChainRoute from './chain.routes';
import RoleRoute from './role.routes';

const initRoutes = (app) => {
  AuthRoute(app);
  UserRoute(app);
  CurrencyRoute(app);
  LanguageRoute(app);
  ExchangeRoute(app);
  PlanRoute(app);
  CoinRoute(app);
  ChainRoute(app);
  RoleRoute(app);
};

export default initRoutes;
