import { activityHandler } from "../../handlers/activities-handler";
import { getActivitySchema } from "../../utils/schema/model/activity.schema";

const activityRoute: PluginType = async (app, opts) => {
  const handler = activityHandler(app);

  app.addHook("onRequest", app.authenticate);

  app.get("/:userId?", { schema: getActivitySchema }, handler.getActivities);
};

export default activityRoute;
