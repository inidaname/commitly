import { userHandler } from "../../handlers/user-handlers";
import {
  followSchema,
  updateUserSchema,
  unFollowSchema,
  getUserSchema,
  checkFollowSchema,
  getPopularUserSchema,
} from "../../utils/schema/model/user.schema";

const userRoutes: PluginType = async (app, otps) => {
  const handler = userHandler(app);
  app.addHook("onRequest", app.authenticate);

  app.put(
    "/",
    {
      schema: updateUserSchema,
    },
    handler.updateUser
  );

  app.get("/", { schema: getUserSchema }, handler.getUserDetail);

  app.post(
    "/follow/:userId",
    {
      schema: followSchema,
    },
    handler.followUser
  );

  app.post("/unfollow/:id", { schema: unFollowSchema }, handler.unFollowUser);
  app.get(
    "/following/:userId",
    { schema: checkFollowSchema },
    handler.getFollow
  );
  app.get(
    "/popular",
    { schema: getPopularUserSchema },
    handler.getPopularUsers
  );
};

export default userRoutes;
