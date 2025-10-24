import { UserService } from "../service/user-service";
import StatusCode from "status-code-enum";
import { CASSuccessCode, CASSuccessMessage } from "../utils/enums";

export const userHandler: UserHandler = (app) => {
  const userService = new UserService(app.prisma);

  return {
    getPopularUsers: async function (_request, reply) {
      const users = await userService.fetchPopularUsers();
      return reply.status(StatusCode.SuccessOK).send({
        code: CASSuccessCode.DATA_RETRIEVED,
        message: CASSuccessMessage.DATA_RETRIEVED,
        data: users,
        status: "success",
      });
    },
    updateUser: async function (request, reply) {
      const body = request.body;
      const { id } = request.user;

      const update = await userService.updateUserDetail(body, id);

      return reply.status(StatusCode.SuccessOK).send({
        code: CASSuccessCode.DATA_UPDATED,
        message: CASSuccessMessage.DATA_UPDATED,
        data: update,
        status: "success",
      });
    },
    getUserDetail: async function (request, reply) {
      const { id } = request.user;
      // const { userId } = request.params;

      console.log("user", id);
      console.log("user_id", request.user);

      const user = await userService.getUserDetails(id);

      return reply.status(StatusCode.SuccessOK).send({
        code: CASSuccessCode.DATA_RETRIEVED,
        message: CASSuccessMessage.DATA_RETRIEVED,
        data: user,
        status: "success",
      });
    },
    followUser: async function (request, reply) {
      const { id } = request.user;
      const { userId } = request.params;

      const follow = await userService.followUserById(userId, id);

      return reply.status(StatusCode.SuccessOK).send({
        code: CASSuccessCode.OPERATION_SUCCESSFUL,
        message: CASSuccessMessage.OPERATION_SUCCESSFUL,
        data: follow,
        status: "success",
      });
    },
    unFollowUser: async function (request, reply) {
      const { id } = request.params;

      const follow = await userService.unfollowUser(id);

      return reply.status(StatusCode.SuccessOK).send({
        code: CASSuccessCode.OPERATION_SUCCESSFUL,
        message: CASSuccessMessage.OPERATION_SUCCESSFUL,
        data: follow,
        status: "success",
      });
    },
    getFollow: async function (request, reply) {
      const { userId } = request.params;
      const { id } = request.user;
      const check = await userService.checkfollow(userId, id);

      return reply.status(StatusCode.SuccessOK).send({
        message: CASSuccessMessage.DATA_RETRIEVED,
        code: CASSuccessCode.DATA_RETRIEVED,
        status: "success",
        data: check,
      });
    },
  };
};
