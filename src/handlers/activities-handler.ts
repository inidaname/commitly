import StatusCode from "status-code-enum";
import { ActivityService } from "../service/activity-services";
import { CASSuccessCode, CASSuccessMessage } from "../utils/enums";

export const activityHandler: ActivityHandler = (app) => {
  const activityService = new ActivityService(app.prisma);

  return {
    createActivity: async function (request, reply) {
      const { id } = request.user;
      const { actorId, ...rest } = request.body;

      const action = await activityService.addActivity(
        rest.userId,
        rest.message,
        rest.type,
        id,
        rest.goalId!
      );
      return reply.status(StatusCode.SuccessCreated).send({
        status: "success",
        code: CASSuccessCode.DATA_CREATED,
        message: CASSuccessMessage.DATA_CREATED,
        data: action,
      });
    },
    getActivities: async function (request, reply) {
      const { id } = request.user;
      const { userId } = request.params;

      const detail = userId ? userId : id;
      const activities = await activityService.fetchActivity(detail);

      return reply.status(StatusCode.SuccessOK).send({
        status: "success",
        code: CASSuccessCode.DATA_RETRIEVED,
        message: CASSuccessMessage.DATA_RETRIEVED,
        data: activities,
      });
    },
  };
};
