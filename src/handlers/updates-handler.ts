import StatusCode from "status-code-enum";
import { UpdatesService } from "../service/updates-service";
import { CASSuccessCode, CASSuccessMessage } from "../utils/enums";
import { GoalService } from "../service/goals-service";

export const updatesHandler: UpdatesHandler = (app) => {
  const updateService = new UpdatesService(app.prisma);
  const goalService = new GoalService(app.prisma);

  return {
    createUpdate: async function (request, reply) {
      const { id } = request.user;
      const { goalId } = request.params;
      const { milestones, todos, userId, ...rest } = request.body;
      const update = await updateService.addUpdate({ userId: id, ...rest });
      await goalService.editGoal(goalId, id, { progress: rest.newProgress });
      const connectUpdate = await updateService.connectMilestoneUpdate({
        updateId: update.id,
        detail: { milestones, todos },
      });

      return reply.status(StatusCode.SuccessCreated).send({
        code: CASSuccessCode.DATA_CREATED,
        message: CASSuccessMessage.DATA_CREATED,
        data: connectUpdate,
        status: "success",
      });
    },
    getMilestoneUpdates: async function (request, reply) {
      // const { id } = request.user;
      const { milestoneId } = request.params;

      const data = await updateService.fetchUpdates(milestoneId);

      return reply.status(StatusCode.SuccessOK).send({
        code: CASSuccessCode.DATA_RETRIEVED,
        message: CASSuccessMessage.DATA_RETRIEVED,
        data,
        status: "success",
      });
    },
  };
};
