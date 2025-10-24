import { FastifyInstance } from "fastify";
import { CommunityService } from "../service/community-service";
import {
  // CASErrorCode,
  // CASErrorMessage,
  CASSuccessCode,
  CASSuccessMessage,
} from "../utils/enums";
import StatusCode from "status-code-enum";

export function collaboHanlder(app: FastifyInstance) {
  const communityService = new CommunityService(app.prisma);

  const addNewCollaboration: CreateCollaboration = async function (
    request,
    reply
  ) {
    const { id } = request.user;
    const body = request.body;

    const collabo = await communityService.createCollaboration({
      ...body,
      userId: id,
    });

    return reply.status(StatusCode.SuccessCreated).send({
      status: "success",
      code: CASSuccessCode.DATA_CREATED,
      message: CASSuccessMessage.DATA_CREATED,
      data: collabo,
    });
  };

  const fetchCollaboById: GetCollaborationByID = async function (
    request,
    reply
  ) {
    const { id } = request.params;
    const { id: userId } = request.user;
    const collabo = await communityService.getCollaborationById(id, userId);

    return reply.status(StatusCode.SuccessCreated).send({
      status: "success",
      code: CASSuccessCode.DATA_RETRIEVED,
      message: CASSuccessMessage.DATA_RETRIEVED,
      data: collabo,
    });
  };

  const updateCollaboById: UpdateCollaborationByID = async function (
    request,
    reply
  ) {
    const { id } = request.params;
    const body = request.body;
    const { id: userId } = request.user;
    const collabo = await communityService.editCollaboration(id, userId, body);

    return reply.status(StatusCode.SuccessCreated).send({
      status: "success",
      code: CASSuccessCode.DATA_UPDATED,
      message: CASSuccessMessage.DATA_UPDATED,
      data: collabo,
    });
  };

  const deleteCollaboById: DeleteCollaborationByID = async function (
    request,
    reply
  ) {
    const { id } = request.params;
    const { id: userId } = request.user;
    const collabo = await communityService.removeCollaboration(id, userId);

    return reply.status(StatusCode.SuccessCreated).send({
      status: "success",
      code: CASSuccessCode.DATA_DELETED,
      message: CASSuccessMessage.DATA_DELETED,
      data: collabo,
    });
  };

  const fetchGoalCollaboBy: GetGoalCollaboration = async function (
    request,
    reply
  ) {
    const { goalId } = request.params;
    const { id } = request.user;
    const collabo = await communityService.getAllGoalCollaborations(goalId, id);

    return reply.status(StatusCode.SuccessCreated).send({
      status: "success",
      code: CASSuccessCode.DATA_RETRIEVED,
      message: CASSuccessMessage.DATA_RETRIEVED,
      data: collabo,
    });
  };

  const fetchUserCollabo: GetAllUserCollaboration = async function (
    request,
    reply
  ) {
    const { userId } = request.params;
    const collabo = await communityService.getAllUsersCollaborations(userId);

    return reply.status(StatusCode.SuccessCreated).send({
      status: "success",
      code: CASSuccessCode.DATA_RETRIEVED,
      message: CASSuccessMessage.DATA_RETRIEVED,
      data: collabo,
    });
  };

  return {
    addNewCollaboration,
    fetchCollaboById,
    fetchGoalCollaboBy,
    fetchUserCollabo,
    updateCollaboById,
    deleteCollaboById,
  };
}
