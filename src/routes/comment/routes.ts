import { commentHandler } from "../../handlers/comment-handler";
import {
  createCommentSchema,
  deleteCommentSchema,
  getCommentByIdSchema,
  getCommentsByGoalIdSchema,
  getCommentsByUserIdSchema,
  updateCommentSchema,
} from "../../utils/schema/model/comment.schema";

const commentRoute: PluginType = async (app, opts) => {
  const handler = commentHandler(app);

  app.post(
    "/",
    { schema: createCommentSchema, preHandler: [app.authenticate] },
    handler.createComment
  );

  app.get(
    "/u/:userId?",
    { schema: getCommentsByUserIdSchema, preHandler: [app.authenticate] },
    handler.getUserComments
  );

  app.get(
    "/g/:goalId",
    { schema: getCommentsByGoalIdSchema },
    handler.getGoalComments
  );

  app.get("/:id", { schema: getCommentByIdSchema }, handler.getCommentById);

  app.put(
    "/:id",
    { schema: updateCommentSchema, preHandler: [app.authenticate] },
    handler.updateComment
  );
  app.delete(
    "/:id",
    { schema: deleteCommentSchema, preHandler: [app.authenticate] },
    handler.deleteComment
  );
};

export default commentRoute;
