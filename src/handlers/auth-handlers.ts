import { FastifyInstance } from "fastify";
import StatusCode from "status-code-enum";
import { AuthService } from "../service/auth-service";
import {
  CASErrorCode,
  CASErrorMessage,
  CASSuccessCode,
  CASSuccessMessage,
} from "../utils/enums";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { NotificationHelper } from "../helpers/notificationl-helper";
import { RandomHelper } from "../helpers/random-helper";

export function createAuthHandlers(app: FastifyInstance) {
  const authService = new AuthService(app.prisma);
  const randomHelper = new RandomHelper();
  const mailer = new NotificationHelper(app.nodemailer);

  const registerUserAccount: CreateUser = async (request, reply) => {
    try {
      const { password, ...rest } = request.body;
      const hashedPassword = await app.bcrypt.hash(password);
      const newUser = await authService.createUserAccount({
        ...rest,
        password: hashedPassword,
      });

      const token = app.jwt.sign({ id: newUser.id, userType: "User" });

      return reply.status(StatusCode.SuccessCreated).send({
        token,
        code: CASSuccessCode.ACCOUNT_CREATED,
        message: CASSuccessMessage.ACCOUNT_CREATED,
        status: "success",
      });
    } catch (error) {
      if (error instanceof PrismaClientKnownRequestError) {
        if (error.code == "P2002") {
          const target = error.meta?.target as string[];
          if (target.some((value) => value === "email")) {
            throw {
              code: CASErrorCode.DUPLICATE_EMAIL,
              message: CASErrorMessage.DUPLICATE_EMAIL,
              statusCode: StatusCode.ClientErrorBadRequest,
              status: "error",
            };
          }
        }
      }
      throw {
        code: CASErrorCode.DUPLICATE_FIELD,
        message: CASErrorMessage.DUPLICATE_FIELD,
        statusCode: StatusCode.ClientErrorBadRequest,
        status: "error",
      };
    }
  };

  const loginUser: LoginType = async (request, reply) => {
    const { email, password } = request.body;
    const user = await authService.getLoginUser(email);

    if (!user || !(await app.bcrypt.compare(password, user.password))) {
      throw {
        code: CASErrorCode.INVALID_CREDENTIALS,
        message: CASErrorMessage.INVALID_CREDENTIALS,
        status: "error",
        statusCode: StatusCode.ClientErrorUnauthorized,
      };
    }

    const token = app.jwt.sign({ id: user.id, userType: "User" });

    return reply.status(StatusCode.SuccessOK).send({
      token,
      code: CASSuccessCode.LOGIN_SUCCESSFUL,
      message: CASSuccessMessage.LOGIN_SUCCESSFUL,
      status: "success",
    });
  };

  const forgotPassword: ForgotPassword = async (request, reply) => {
    const { detail } = request.body as { detail: string };
    const user = await authService.getLoginUser(detail);

    if (!user) {
      throw {
        code: CASErrorCode.USER_NOT_FOUND,
        message: CASErrorMessage.USER_NOT_FOUND,
        status: "error",
        statusCode: StatusCode.ClientErrorUnauthorized,
      };
    }

    const uuids = randomHelper.randomID();
    const otp = randomHelper.generateOTP();
    const startPwd = await authService.startForgotPassword(user.id, uuids.uuid);

    const mailUser = await mailer.sendUserMail(
      user.email,
      "Password forgot",
      startPwd.token + otp
    );

    return reply.status(StatusCode.SuccessCreated).send({
      data: mailUser,
      code: CASSuccessCode.PASSWORD_CHANGED,
      message: CASSuccessMessage.PASSWORD_CHANGED,
      status: "success",
    });
  };

  const getForgotPassword: GetForgotPassword = async (request, reply) => {
    const { token } = request.params;
    const readable = randomHelper.decodeId(token);
    const passwordToken = await authService.getPasswordToken(readable);

    if (!passwordToken) {
      throw {
        code: CASErrorCode.PASSWORD_TOKEN_EXPIRED,
        message: CASErrorMessage.PASSWORD_TOKEN_EXPIRED,
        statusCode: StatusCode.ClientErrorBadRequest,
        status: "error",
      };
    }

    return reply.status(StatusCode.SuccessOK).send({
      message: CASSuccessMessage.DATA_RETRIEVED,
      code: CASSuccessCode.DATA_RETRIEVED,
      data: passwordToken,
      status: "success",
    });
  };

  const checkOTP: CheckOTP = async (request, reply) => {
    const { token } = request.params;
    // const { otp } = request.body;
    const readable = randomHelper.decodeId(token);
    const passwordToken = await authService.getPasswordToken(readable);

    if (!passwordToken) {
      throw {
        code: CASErrorCode.PASSWORD_TOKEN_EXPIRED,
        message: CASErrorMessage.PASSWORD_TOKEN_EXPIRED,
        statusCode: StatusCode.ClientErrorBadRequest,
        status: "error",
      };
    }

    // const getOTP = await this.app.redis.get(passwordToken.userId);

    // const otpObj = getOTP && JSON.parse(getOTP);

    // if (otp !== otpObj.otp) {
    //   throw {
    //     code: CASErrorCode.OTP_INCORRECT,
    //     message: CASErrorMessage.OTP_INCORRECT,
    //     status: "error",
    //     statusCode: StatusCode.ClientErrorBadRequest,
    //   };
    // }

    return reply.status(StatusCode.SuccessOK).send({
      data: {},
      status: "success",
      message: CASSuccessMessage.DATA_RETRIEVED,
      code: CASSuccessCode.DATA_RETRIEVED,
    });
  };

  const updatePassword: ChangePassword = async (request, reply) => {
    const { password, oldPassword } = request.body;
    const { id } = request.user;

    if (!oldPassword) {
      throw {
        code: CASErrorCode.PASSWORD_TOKEN_EXPIRED,
        message: CASErrorMessage.PASSWORD_TOKEN_EXPIRED,
        statusCode: StatusCode.ClientErrorBadRequest,
        status: "error",
      };
    }

    const user = await authService.getLoginUser(id);

    if (!user) {
      throw {
        code: CASErrorCode.PASSWORD_TOKEN_EXPIRED,
        message: CASErrorMessage.PASSWORD_TOKEN_EXPIRED,
        statusCode: StatusCode.ClientErrorBadRequest,
        status: "error",
      };
    }

    const checkPwd = await app.bcrypt.compare(oldPassword, user.password);

    if (!checkPwd) {
      throw {
        code: CASErrorCode.PASSWORD_TOKEN_EXPIRED,
        message: CASErrorMessage.PASSWORD_TOKEN_EXPIRED,
        statusCode: StatusCode.ClientErrorBadRequest,
        status: "error",
      };
    }

    const hashedPassword = await app.bcrypt.hash(password);
    await authService.updateUserPassword(id, hashedPassword);

    return reply.status(StatusCode.SuccessCreated).send({
      data: {},
      status: "success",
      message: CASSuccessMessage.DATA_UPDATED,
      code: CASSuccessCode.DATA_UPDATED,
    });
  };

  // Forgot password to change
  const changePassword: ChangePassword = async (request, reply) => {
    const { password } = request.body;
    const { token } = request.params;
    const readable = randomHelper.decodeId(token);
    const passwordToken = await authService.getPasswordToken(readable);

    if (!passwordToken) {
      throw {
        code: CASErrorCode.PASSWORD_TOKEN_EXPIRED,
        message: CASErrorMessage.PASSWORD_TOKEN_EXPIRED,
        statusCode: StatusCode.ClientErrorBadRequest,
        status: "error",
      };
    }

    // const getOTP = await this.app.redis.get(passwordToken.userId);

    // if (!getOTP) {
    //   throw {
    //     code: CASErrorCode.PASSWORD_TOKEN_EXPIRED,
    //     message: CASErrorMessage.PASSWORD_TOKEN_EXPIRED,
    //     statusCode: StatusCode.ClientErrorBadRequest,
    //     status: "error",
    //   };
    // }

    // const otpObj = JSON.parse(getOTP);

    // const update = await this.service.updatePasswordToken(otpObj.passwordId);

    const hashedPassword = await app.bcrypt.hash(password);
    await authService.updateUserPassword(passwordToken.userId, hashedPassword);

    return reply.status(StatusCode.SuccessCreated).send({
      data: {},
      status: "success",
      message: CASSuccessMessage.DATA_UPDATED,
      code: CASSuccessCode.DATA_UPDATED,
    });
  };

  return {
    registerUserAccount,
    loginUser,
    forgotPassword,
    getForgotPassword,
    checkOTP,
    updatePassword,
    changePassword,
  };
}
