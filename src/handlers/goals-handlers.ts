import { FastifyInstance } from "fastify";
import { GoalService } from "../service/goals-service";
import {
  // CASErrorCode,
  // CASErrorMessage,
  CASSuccessCode,
  CASSuccessMessage,
} from "../utils/enums";
import StatusCode from "status-code-enum";

export function goalsHandler(app: FastifyInstance) {
  const goalService = new GoalService(app.prisma);

  const addNewGoal: CreateGoal = async (request, reply) => {
    const { ...data } = request.body;
    const { id } = request.user;
    const { goalId } = request.query;
    const goal = await goalService.createGoal({ ownerId: id, ...data }, goalId);

    return reply.status(StatusCode.SuccessCreated).send({
      status: "success",
      code: CASSuccessCode.DATA_CREATED,
      message: CASSuccessMessage.DATA_CREATED,
      data: goal,
    });
  };

  const getGoalByID: GetGoalById = async (request, reply) => {
    const { goalId } = request.params;
    const { id } = request.user;
    const goal = await goalService.getSingleGoal(goalId, id);

    return reply.status(StatusCode.SuccessOK).send({
      status: "success",
      code: CASSuccessCode.DATA_RETRIEVED,
      message: CASSuccessMessage.DATA_RETRIEVED,
      data: goal,
    });
  };

  const deleteGoalByID: GetGoalById = async (request, reply) => {
    const { goalId } = request.params;
    const { id } = request.user;

    const goal = await goalService.removeGoal(goalId, id);

    return reply.status(StatusCode.SuccessOK).send({
      status: "success",
      code: CASSuccessCode.DATA_DELETED,
      message: CASSuccessMessage.DATA_DELETED,
      data: goal,
    });
  };

  const getPublicGoals: GetPublicGoals = async (request, reply) => {
    const { visibility, cursorId, status } = request.query;
    const { id } = request.user;
    const goals = await goalService.getAllPublicGoals(
      id,
      cursorId,
      visibility,
      status
    );

    return reply.status(StatusCode.SuccessOK).send({
      status: "success",
      code: CASSuccessCode.DATA_RETRIEVED,
      message: CASSuccessMessage.DATA_RETRIEVED,
      data: goals,
    });
  };

  const getUsersGoal: GetUsersGoals = async (request, reply) => {
    const { id } = request.user;
    const goals = await goalService.getUsersGoals({ userId: id });

    return reply.status(StatusCode.SuccessOK).send({
      status: "success",
      code: CASSuccessCode.DATA_RETRIEVED,
      message: CASSuccessMessage.DATA_RETRIEVED,
      data: goals,
    });
  };

  const getPublicGoalsByUserId: GetGoalsByUserId = async (request, reply) => {
    const { userId } = request.params;
    const { cursorId } = request.query;
    const goals = await goalService.getUsersGoals({
      userId,
      cursorId,
      privacy: "PUBLIC",
    });

    return reply.status(StatusCode.SuccessOK).send({
      status: "success",
      code: CASSuccessCode.DATA_RETRIEVED,
      message: CASSuccessMessage.DATA_RETRIEVED,
      data: goals,
    });
  };

  const getGoalsByUserId: GetGoalsByUserId = async (request, reply) => {
    const { userId } = request.params;
    const { id } = request.user;
    const { cursorId } = request.query;
    const goals = await goalService.getUsersGoals({
      userId,
      cursorId,
      authUser: id,
      privacy: "PUBLIC",
    });

    return reply.status(StatusCode.SuccessOK).send({
      status: "success",
      code: CASSuccessCode.DATA_RETRIEVED,
      message: CASSuccessMessage.DATA_RETRIEVED,
      data: goals,
    });
  };

  const updateGoal: UpdateGoal = async (request, reply) => {
    const { goalId } = request.params;
    const { id } = request.user;
    const data = request.body;
    const goal = await goalService.editGoal(goalId, id, data);

    return reply.status(StatusCode.SuccessResetContent).send({
      status: "success",
      code: CASSuccessCode.DATA_UPDATED,
      message: CASSuccessMessage.DATA_UPDATED,
      data: goal,
    });
  };

  return {
    deleteGoalByID,
    getPublicGoals,
    getUsersGoal,
    getPublicGoalsByUserId,
    getGoalsByUserId,
    updateGoal,
    addNewGoal,
    getGoalByID,
  };
}
