import { createAuthHandlers } from "../../handlers/auth-handlers";
import {
  forgotPassword,
  loginSchema,
  userSchema,
  passwordTokenSchema,
  otpSchema,
} from "../../utils/schema/model/account.schema";

const authUserRoutes: PluginType = async (app, opts) => {
  const userHandler = createAuthHandlers(app);

  // Create new User
  app.post(
    "/register",
    { schema: userSchema },
    userHandler.registerUserAccount
  );

  // Login registered User
  app.post("/login", { schema: loginSchema }, userHandler.loginUser);

  // Initiate forgot password
  app.post(
    "/forgot-password",
    { schema: forgotPassword },
    userHandler.forgotPassword
  );

  // Get forgot password to help change
  app.get(
    "/password-token/:token",
    { schema: passwordTokenSchema },
    userHandler.getForgotPassword
  );

  // Check OTP
  app.post("/password-otp/:token", { schema: otpSchema }, userHandler.checkOTP);

  // Change Password
  app.put(
    "/password-change/:token",
    { schema: otpSchema },
    userHandler.checkOTP
  );
};

export default authUserRoutes;
