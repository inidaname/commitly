import { goalsHandler } from "../../handlers/goals-handlers";
import {
  createGoalSchema,
  getUserGoalSchema,
  getGoalByIDSchema,
  deleteGoalByIDSchema,
  updateGoalByIDSchema,
  fetchGoalsFeedSchema,
  fetchGoalsByUserIdSchema,
  fetchUsersGoalsPublicSchema,
  fetchGoalsPublicSchema,
  fetchSinglGoalPublicSchema,
} from "../../utils/schema/model/goals.schema";

const goalRoutes: PluginType = async (app, opts) => {
  const goalHandler = goalsHandler(app);
  app.post(
    "/",
    { schema: createGoalSchema, preHandler: [app.authenticate] },
    goalHandler.addNewGoal
  );
  app.get(
    "/",
    { preHandler: [app.authenticate], schema: getUserGoalSchema },
    goalHandler.getUsersGoal
  );
  app.get(
    "/feeds",
    { preHandler: [app.authenticate], schema: fetchGoalsFeedSchema },
    goalHandler.getPublicGoals
  );
  app.get(
    "/feeds/:userId",
    { preHandler: [app.authenticate], schema: fetchGoalsByUserIdSchema },
    goalHandler.getGoalsByUserId
  );
  app.get(
    "/public/u/:userId",
    { schema: fetchUsersGoalsPublicSchema },
    goalHandler.getPublicGoalsByUserId
  );
  app.get(
    "/public/g/:goalId",
    { schema: fetchSinglGoalPublicSchema },
    goalHandler.getGoalByID
  );
  app.get(
    "/public",
    { schema: fetchGoalsPublicSchema },
    goalHandler.getPublicGoals
  );
  app.get(
    "/:goalId",
    { preHandler: [app.authenticate], schema: getGoalByIDSchema },
    goalHandler.getGoalByID
  );
  app.delete(
    "/:goalId",
    { preHandler: [app.authenticate], schema: deleteGoalByIDSchema },
    goalHandler.deleteGoalByID
  );
  app.put(
    "/:goalId",
    { preHandler: [app.authenticate], schema: updateGoalByIDSchema },
    goalHandler.updateGoal
  );
};

export default goalRoutes;
