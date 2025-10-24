import { updatesHandler } from "../../../handlers/updates-handler";
import { createUpdateSchema } from "../../../utils/schema/model/updates.schema";

const updatesRoutes: PluginType = async (app, opts) => {
  const handler = updatesHandler(app);

  app.post(
    "/:goalId",
    { preHandler: [app.authenticate], schema: createUpdateSchema },
    handler.createUpdate
  );
};

export default updatesRoutes;
