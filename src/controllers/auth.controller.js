import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import config from '../config/auth.config';
import NodeMailer from '../config/nodemailer.config';
import Role from '../models/role.model';
import User from '../models/user.model';
import Plan from '../models/plan.model';
import RefreshToken from '../models/refreshtoken.model';
import Logger from '../config/winston';

const signup = async (req, res) => {
  const { username, email, password } = req.body;
  const expireConfirm = config.jwt_confirmation_expirein;
  const token = jwt.sign(
    { username, email, password },
    config.jwt_confirmation_secret,
    { expiresIn: expireConfirm }
  );

  try {
    await new User({
      username: username,
      email: email,
      password: password,
      isVerified: false,
    }).validate();

    await NodeMailer.sendConfirmationEmail(
      username,
      email,
      token,
      expireConfirm
    );
    return res.status(200).send({
      message: 'Email has been sent, please validate your account!',
    });
  } catch (err) {
    console.log('err: ', err);
    res.status(500).send({ message: err });
    return err;
  }
};

const verifyUser = async (req, res) => {
  const token = req.params.token;

  if (token) {
    jwt.verify(
      token,
      config.jwt_confirmation_secret,
      async function (err, decoded) {
        if (err) {
          return res.status(403).json({
            message: 'Invalid or Expired link! Please try to sign up again.',
          });
        }

        const { username, email, password } = decoded;
        var newUser = new User({
          username: username,
          email: email,
          password: password,
          isVerified: true,
          preferences: {
            theme: 'system',
          },
        });

        try {
          await newUser.save();
          NodeMailer.sendWelcomeEmail(username, email);
          return res.status(200).send({
            message: 'Your account has been verified. You can now Log In.',
          });
        } catch (err) {
          console.log(err.toJSON());
          return res.status(400).json({
            message: err,
          });
        }
      }
    );
  } else {
    return res.status(403).json({ message: 'Missing Token confirmation!' });
  }
};

const signin = async (req, res) => {
  const { username, password } = req.body;

  try {
    let user = await User.findOne({
      $or: [{ email: username }, { username: username }],
    })
      .populate('roles plan preferences.currency preferences.language', '-__v')
      .exec();

    if (!user) {
      return res
        .status(404)
        .send({ message: 'User Not found or not yet confirmed!' });
    }

    if (user.isBanned) {
      return res.status(401).send({
        message: 'Your Account is Banned. Please ask the support team!',
      });
    }

    if (!user.isVerified) {
      return res.status(401).send({
        message: 'Pending Account. Please Verify Your Email!',
      });
    }

    const isValidPassword = await user.comparePassword(user.password, password);
    if (!isValidPassword) {
      return res.status(401).send({
        accessToken: null,
        message: 'Invalid Password!',
      });
    }

    let token = jwt.sign({ id: user.id }, config.secret, {
      expiresIn: config.jwtExpiration,
    });
    let refreshToken = await RefreshToken.createToken(user);
    let authorities = [];

    for (let i = 0; i < user.roles.length; i++) {
      authorities.push('_ROLE_' + user.roles[i].name.toUpperCase());
    }

    let cleanUser = await user.toJSON();

    cleanUser.accessToken = token;
    cleanUser.refreshToken = refreshToken;
    cleanUser.roles = authorities;

    return res.status(200).send(cleanUser);
  } catch (err) {
    return res.status(500).send({ message: err });
  }
};

const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    let user = await User.findOne({ email }).exec();

    if (!user) {
      return res
        .status(404)
        .send({ message: `User with this email doesn't exist!` });
    }

    if (user.isBanned) {
      return res.status(401).send({
        message: 'Your Account is Banned. Please ask the support team!',
      });
    }

    if (!user.isVerified) {
      return res.status(401).send({
        message: 'Pending Account. Please Verify Your Email first!',
      });
    }

    let token = jwt.sign({ _id: user._id }, config.jwt_forgotpassword_secret, {
      expiresIn: config.jwt_forgotpassword_expirein,
    });

    await NodeMailer.sendForgetPasswordEmail(
      user,
      token,
      config.jwt_forgotpassword_expirein
    );
    await user.updateOne({ resetLink: token });

    return res.status(200).send({
      message:
        'Reset password email link has been sent, please follow the instructions.',
    });
  } catch (err) {
    return res.status(500).send({ message: err });
  }
};

const resetPassword = async (req, res) => {
  const { id, token, password } = req.body;

  if (!token || !id) {
    return res.status(401).send({
      message: 'Invalid link! Please try to reset your password again!',
    });
  }

  try {
    const verify = jwt.verify(
      token,
      config.jwt_forgotpassword_secret,
      function (err, decoded) {
        if (err) {
          throw { code: 401, message: `Invalid or Expired link! ${err}` };
        }
        return decoded;
      }
    );

    const newUser = await User.findOneAndUpdate(
      { _id: id },
      { $set: { password: password, resetLink: '' } },
      { new: true, runValidators: true }
    );

    if (newUser.isBanned) {
      return res.status(401).send({
        message: 'Your Account is Banned. Please ask the support team!',
      });
    }

    if (!newUser.isVerified) {
      return res.status(401).send({
        message: 'Pending Account. Please Verify Your Email first!',
      });
    }

    NodeMailer.sendNewPasswordEmail(newUser);
    return res.status(200).send({ message: 'Password has been changed!' });
  } catch (err) {
    return res.status(err.code).send({ message: err.message });
  }
};

const refreshToken = async (req, res) => {
  const { refreshToken: requestToken } = req.body;

  if (requestToken == null) {
    return res.status(403).json({ message: 'Refresh Token is required!' });
  }

  try {
    let refreshToken = await RefreshToken.findOne({ token: requestToken });

    if (!refreshToken) {
      res.status(403).json({ message: 'Refresh token is not in database!' });
      return;
    }

    if (RefreshToken.verifyExpiration(refreshToken)) {
      RefreshToken.findByIdAndRemove(refreshToken._id, {
        useFindAndModify: false,
      }).exec();

      res.status(403).json({
        message: 'Refresh token was expired. Please make a new signin request',
      });
      return;
    }

    let newAccessToken = jwt.sign(
      { id: refreshToken.user._id },
      config.secret,
      {
        expiresIn: config.jwtExpiration,
      }
    );

    return res.status(200).json({
      accessToken: newAccessToken,
      refreshToken: refreshToken.token,
    });
  } catch (err) {
    return res.status(500).send({ message: err });
  }
};

const signout = async (req, res) => {
  const token = req.headers['x-access-token'];
  console.log(token);

  if (!refreshToken) return res.sendStatus(204);
  /*
  const user = await User.findAll({
    where: {
      refreshToken: refreshToken,
    },
  });
  console.log(user);

  if (!user[0]) return res.sendStatus(204);
  const userId = user[0].id;
  await User.update(
    { refresh_token: null },
    {
      where: {
        id: userId,
      },
    }
  );
  res.clearCookie('refreshToken');
  return res.sendStatus(200);*/
};

const AuthController = {
  signup,
  signin,
  signout,
  refreshToken,
  verifyUser,
  forgotPassword,
  resetPassword,
};

export default AuthController;
