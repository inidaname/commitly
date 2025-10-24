import StatusCode from "status-code-enum";
import { MainService } from "../service/main-service";
import { CASSuccessCode, CASSuccessMessage } from "../utils/enums";

export const mainHandler: MainHandler = (app) => {
  const mainService = new MainService(app.prisma);

  return {
    getMilestonesList: async function (request, reply) {
      const { id } = request.user;
      const milestones = await mainService.fetchMilestones(id);
      return reply.status(StatusCode.SuccessOK).send({
        data: milestones,
        status: "success",
        code: CASSuccessCode.DATA_RETRIEVED,
        message: CASSuccessMessage.DATA_RETRIEVED,
      });
    },

    getProgressStat: async function (request, reply) {
      const { id } = request.user;
      const stats = await mainService.fetchProgressStats(id);

      return reply.status(StatusCode.SuccessOK).send({
        data: stats,
        status: "success",
        code: CASSuccessCode.DATA_RETRIEVED,
        message: CASSuccessMessage.DATA_RETRIEVED,
      });
    },

    getCategories: async function (_request, reply) {
      const categories = await mainService.fetchCategories();
      return reply.status(StatusCode.SuccessOK).send({
        code: CASSuccessCode.DATA_RETRIEVED,
        message: CASSuccessMessage.DATA_RETRIEVED,
        status: "success",
        data: categories,
      });
    },
  };
};
