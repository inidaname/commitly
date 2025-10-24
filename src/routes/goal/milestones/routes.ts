import { milestoneHandler } from "../../../handlers/milestone-handlers";
import {
  createMilestoneSchema,
  getMilestoneByIdSchema,
  getMilestonesByGoalIdSchema,
  updateMilestoneSchema,
  deleteMilestoneSchema,
  getMilestonesByUserIdSchema,
} from "../../../utils/schema/model/milestone.schema";

const milestoneRoutes: PluginType = async (app, opts) => {
  const handler = milestoneHandler(app);

  app.addHook("onRequest", app.authenticate);

  app.post(
    "/",
    {
      schema: createMilestoneSchema,
    },
    handler.createMilestone
  );

  app.get(
    "/:milestoneId",
    {
      schema: getMilestoneByIdSchema,
    },
    handler.getMilestoneById
  );

  app.get(
    "/user/:userId?",
    { schema: getMilestonesByUserIdSchema },
    handler.getUserMileStone
  );

  app.get(
    "/goal/:goalId",
    {
      schema: getMilestonesByGoalIdSchema,
    },
    handler.getMilestonesByGoalId
  );

  app.put(
    "/:milestoneId",
    {
      schema: updateMilestoneSchema,
    },
    handler.updateMilestone
  );

  app.delete(
    "/:milestoneId",
    {
      schema: deleteMilestoneSchema,
    },
    handler.deleteMilestone
  );
};

export default milestoneRoutes;
