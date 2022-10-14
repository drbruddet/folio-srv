import nodemailer from 'nodemailer';
import Logger from '../config/winston';
import { config } from 'dotenv';
config();

const mailer = {
  service: process.env.NODE_MAIL_SERVICE,
  port: parseInt(process.env.NODE_MAIL_PORT),
  username: process.env.NODE_MAIL_USER,
  password: process.env.NODE_MAIL_PASS,
  client_url: process.env.CLIENT_URL,
  app_email_support: process.env.APP_EMAIL_SUPPORT,
  app_email_donotreply: process.env.APP_EMAIL_DONOTREPLY,
};

// USING MAILTRAP
const transport = nodemailer.createTransport({
  host: mailer.service,
  port: mailer.port,
  auth: {
    user: mailer.username,
    pass: mailer.password,
  },
});

//fewfewqgqwege@gmail.com
// fewfewqgqwege

export const sendConfirmationEmail = async (
  username,
  email,
  token,
  expireIn
) => {
  try {
    const res = await transport.sendMail({
      from: mailer.app_email_donotreply,
      to: email,
      subject: 'Confirmation instructions for Folio App account',
      html: `<h1>Welcome ${username}</h1>
        <h2>Thank you for signing up to Folio App.</h2>
        <p>Please verify your email address: ${email} by clicking the button below.</p>
        <a href=${mailer.client_url}/confirm/${token}>Confirm My Account</a>
        <br/>
        <p>Please note that unverified accounts are automatically deleted in ${expireIn} after sign up.</p>
        <p>If you didn't request this, please ignore this email.</p>
        </div>`,
    });
  } catch (err) {
    Logger.error(`[ NODE MAILER PROBLEM ]: ${err}`);
    return err;
  }
};

export const sendWelcomeEmail = async (username, email) => {
  try {
    const res = await transport.sendMail({
      from: mailer.app_email_donotreply,
      to: email,
      subject: 'Welcome to Folio App! Your Portfolio can begin',
      html: `<h1>Hi ${username}!</h1>
        <p>We are happy to see you on Folio App!</p>
        <p>Now you have a new portfolio manager you can use safely.</p>
        <h2>How to get started</h2>
        <p>
          <li><a href=${mailer.client_url}/login>Log In</a>to your account</li>
          <li>In the user settings, go tou your accounts, and register new accounts.</li>
          <li>Have fun fetching your accounts data</li>
        </p>
        <br/>
        <a href=${mailer.client_url}/login>Get Started!</a>
        <br/>
        <p>Have questions? Please, review the <a href=${mailer.client_url}/help>Help Page</a>. If you can't find the answer there,
          contact us at <a href=mailto:support@folioapp.io>support@folioapp.io</a>
        </p>
        </div>`,
    });
  } catch (err) {
    Logger.error(`[ NODE MAILER PROBLEM ]: ${err}`);
    return err;
  }
};

export const sendForgetPasswordEmail = async (user, token, expireIn) => {
  try {
    const res = await transport.sendMail({
      from: mailer.app_email_donotreply,
      to: user.email,
      subject: 'Reset password instructions for Folio App account',
      html: `<h1>Hello ${user.email}</h1>
        <p>Someone has requested a link to change your password. You can do this through the button below.</p>
        <a href=${mailer.client_url}/reset-password/${user.id}/${token}>Change My Password</a>
        <br/>
        <p>Please note that reset password links are automatically deleted in ${expireIn}.</p>
        <p>If you didn't request this, please ignore this email. Your password will stay safe and won't be changed.</p>
        </div>`,
    });
  } catch (err) {
    Logger.error(`[ NODE MAILER PROBLEM ]: ${err}`);
    return err;
  }
};

export const sendNewPasswordEmail = async (user) => {
  try {
    const res = await transport.sendMail({
      from: mailer.app_email_donotreply,
      to: user.email,
      subject: 'Folio App. Password change confirmation.',
      html: `<h1>Hello ${user.email}</h1>
        <p>Someone has requested a password change. Now your password successfully changed,
          you can <a href=${mailer.client_url}/login>Log In</a> with your new password!
        </p>
        </div>`,
    });
  } catch (err) {
    Logger.error(`[ NODE MAILER PROBLEM ]: ${err}`);
    return err;
  }
};

// TODO: Unbanned
// Check if user don't utilise the app for a certain time, with a cron
export const sendBannedEmail = (username, email, confirmationCode) => {
  try {
    const res = transport.sendMail({
      from: mailer.app_email_support,
      to: email,
      subject: 'Folio App - Your Account has been suspended!',
      html: `<h1></h1>
        <h2>Hello ${username}</h2>
        <p>Your account has been suspended. Please reactivate your email by clicking on the following link</p>
        <a href=${mailer.client_url}/auth/unbanned/${confirmationCode}> Click here</a>
        </div>`,
    });
  } catch (err) {
    Logger.error(`[ NODE MAILER PROBLEM ]: ${err}`);
    return err;
  }
};

const NodeMailer = {
  sendConfirmationEmail,
  sendWelcomeEmail,
  sendForgetPasswordEmail,
  sendNewPasswordEmail,
  sendBannedEmail,
};

export default NodeMailer;
