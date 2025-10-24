import StatusCode from "status-code-enum";
import { CommentsService } from "../service/comments-service";
import { CASSuccessCode, CASSuccessMessage } from "../utils/enums";

export const commentHandler: CommentHanlder = function (app) {
  const commentService = new CommentsService(app.prisma);

  return {
    createComment: async function (request, reply) {
      const { id: userId } = request.user;
      const body = request.body;

      const comment = await commentService.addComment({ userId, ...body });

      return reply.status(StatusCode.SuccessCreated).send({
        data: comment,
        status: "success",
        code: CASSuccessCode.DATA_CREATED,
        message: CASSuccessMessage.DATA_CREATED,
      });
    },
    deleteComment: async function (request, reply) {
      const { id: userId } = request.user;
      const { id } = request.params;

      await commentService.removeComment(id, userId);

      return reply.status(StatusCode.SuccessOK).send({
        data: null,
        status: "success",
        code: CASSuccessCode.DATA_DELETED,
        message: CASSuccessMessage.DATA_DELETED,
      });
    },

    getCommentById: async function (request, reply) {
      const { id } = request.params;
      const comment = await commentService.fetchCommentById(id);

      return reply.status(StatusCode.SuccessOK).send({
        data: comment,
        status: "success",
        code: CASSuccessCode.DATA_RETRIEVED,
        message: CASSuccessMessage.DATA_RETRIEVED,
      });
    },

    getGoalComments: async function (request, reply) {
      const { goalId } = request.params;
      const comments = await commentService.fetchGoalsComments(goalId);

      return reply.status(StatusCode.SuccessOK).send({
        data: comments,
        status: "success",
        code: CASSuccessCode.DATA_RETRIEVED,
        message: CASSuccessMessage.DATA_RETRIEVED,
      });
    },
    getUserComments: async function (request, reply) {
      const { userId } = request.params;
      const { id } = request.user;

      const detail = userId ? userId : id;

      const comments = await commentService.fetchUserComments(detail);

      return reply.status(StatusCode.SuccessOK).send({
        data: comments,
        status: "success",
        code: CASSuccessCode.DATA_RETRIEVED,
        message: CASSuccessMessage.DATA_RETRIEVED,
      });
    },

    updateComment: async function (request, reply) {
      const { id: userId } = request.user;
      const { content } = request.body;
      const { id } = request.params;

      const comment = await commentService.editComment(id, { userId, content });

      return reply.status(StatusCode.SuccessOK).send({
        data: comment,
        status: "success",
        code: CASSuccessCode.DATA_RETRIEVED,
        message: CASSuccessMessage.DATA_RETRIEVED,
      });
    },
  };
};
