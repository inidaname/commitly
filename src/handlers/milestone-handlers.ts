import StatusCode from "status-code-enum";
import { MilestoneService } from "../service/milestone-service";
import {
  CASErrorCode,
  CASErrorMessage,
  CASSuccessCode,
  CASSuccessMessage,
} from "../utils/enums";

export const milestoneHandler: MilestoneHandlers = (app) => {
  const milestoneService = new MilestoneService(app.prisma);

  return {
    async createMilestone(req, reply) {
      try {
        const { creatorId, ...rest } = req.body;
        const { id } = req.user;
        const milestone = await milestoneService.createMileStone({
          creatorId: id,
          ...rest,
        });
        reply.status(201).send({
          status: "success",
          message: CASSuccessMessage.DATA_CREATED,
          code: CASSuccessCode.DATA_CREATED,
          data: milestone,
        });
      } catch (error) {
        console.log("error", error);
        reply.status(400).send({
          status: "error",
          message: CASErrorMessage.INVALID_FIELD_FORMAT,
          code: CASErrorCode.INVALID_FIELD_FORMAT,
          data: null,
        });
      }
    },

    async getUserMileStone(request, reply) {
      try {
        const { userId } = request.params;
        const { cursorId, take } = request.query;
        const id = userId ? userId : request.user.id;
        const milestone = await milestoneService.getUserMilstones(
          id,
          cursorId,
          take
        );
        reply.status(StatusCode.SuccessAccepted).send({
          status: "success",
          code: CASSuccessCode.DATA_RETRIEVED,
          message: CASSuccessMessage.DATA_RETRIEVED,
          data: milestone,
        });
      } catch (error) {
        reply.code(StatusCode.ClientErrorUnauthorized).send({
          status: "error",
          message: CASErrorMessage.UNAUTHORIZED_ACCESS,
          code: CASErrorCode.UNAUTHORIZED_ACCESS,
          data: null,
        });
      }
    },

    async getMilestoneById(req, reply) {
      try {
        const { milestoneId } = req.params;
        const userId = req.user.id;
        const milestone = await milestoneService.getMilestoneById(
          milestoneId,
          userId
        );
        if (!milestone) {
          return reply.status(404).send({
            status: "error",
            message: CASErrorMessage.UNAUTHORIZED_ACCESS,
            code: CASErrorCode.UNAUTHORIZED_ACCESS,
            data: null,
          });
        }
        reply.status(200).send({
          status: "success",
          code: CASSuccessCode.DATA_RETRIEVED,
          message: CASSuccessMessage.DATA_RETRIEVED,
          data: milestone,
        });
      } catch (error) {
        reply.code(403).send({
          status: "error",
          message: CASErrorMessage.UNAUTHORIZED_ACCESS,
          code: CASErrorCode.UNAUTHORIZED_ACCESS,
          data: null,
        });
      }
    },

    async getMilestonesByGoalId(req, reply) {
      try {
        const { goalId } = req.params;
        const userId = req.user.id;
        const { cursorId, take } = req.query;
        const milestones = await milestoneService.getMilestonesByGoalId(
          goalId,
          userId,
          cursorId,
          take
        );
        reply.status(200).send({
          status: "success",
          code: CASSuccessCode.DATA_RETRIEVED,
          message: CASSuccessMessage.DATA_RETRIEVED,
          data: milestones,
        });
      } catch (error) {
        reply.code(400).send({
          status: "error",
          message: CASErrorMessage.UNAUTHORIZED_ACCESS,
          code: CASErrorCode.UNAUTHORIZED_ACCESS,
          data: null,
        });
      }
    },

    async updateMilestone(req, reply) {
      try {
        const { milestoneId } = req.params;
        const userId = req.user.id;
        const data = req.body;
        const updatedMilestone = await milestoneService.updateMilestone(
          milestoneId,
          data,
          userId
        );
        reply.send({
          status: "success",
          code: CASSuccessCode.DATA_UPDATED,
          message: CASSuccessMessage.DATA_UPDATED,
          data: updatedMilestone,
        });
      } catch (error) {
        reply.code(403).send({
          status: "error",
          message: CASErrorMessage.UNAUTHORIZED_ACCESS,
          code: CASErrorCode.UNAUTHORIZED_ACCESS,
          data: null,
        });
      }
    },

    async deleteMilestone(req, reply) {
      try {
        const { milestoneId } = req.params;
        const userId = req.user.id;
        await milestoneService.deleteMilestone(milestoneId, userId);
        reply.send({
          status: "success",
          code: CASSuccessCode.DATA_DELETED,
          message: CASSuccessMessage.DATA_DELETED,
          data: null,
        });
      } catch (error) {
        reply.code(403).send({
          status: "error",
          message: CASErrorMessage.UNAUTHORIZED_ACCESS,
          code: CASErrorCode.UNAUTHORIZED_ACCESS,
          data: null,
        });
      }
    },
  };
};
