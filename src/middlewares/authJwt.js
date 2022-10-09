import jwt from 'jsonwebtoken';
import config from '../config/auth.config';
import User from '../models/user.model';

const { TokenExpiredError } = jwt;

const catchError = (err, res) => {
  if (err instanceof TokenExpiredError) {
    return res
      .status(401)
      .send({ message: 'Unauthorized! Access Token was expired!' });
  }

  return res.sendStatus(401).send({ message: 'Unauthorized!' });
};

const verifyToken = (req, res, next) => {
  let token = req.headers['x-access-token'];

  if (!token) {
    return res.status(403).send({ message: 'No token provided!' });
  }

  jwt.verify(token, config.secret, (err, decoded) => {
    if (err) {
      return catchError(err, res);
    }
    req.userId = decoded.id;
    next();
  });
};

const isAdmin = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      throw 'No User Found!';
    }

    if (user.isAdmin) {
      next();
      return;
    } else {
      res.status(403).send({ message: 'Require Admin Role!' });
      return;
    }
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const authJwt = {
  verifyToken,
  isAdmin,
};

export default authJwt;
