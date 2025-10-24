import { collaboHanlder } from "../../handlers/community-handlers";
import {
  getCollaborationByIdSchema,
  updateCollaborationByIdSchema,
  newCollaborationsSchema,
  deleteCollaborationByIdSchema,
  getCollaborationsByUserIDSchema,
  getCollaborationsByGoalIDSchema,
} from "../../utils/schema/model/cummunity.schema";

const collaborationRoutes: PluginType = async function (app, opts) {
  const collaboration = collaboHanlder(app);
  app.addHook("onRequest", app.authenticate);

  app.post(
    "",
    { schema: newCollaborationsSchema },
    collaboration.addNewCollaboration
  );
  app.get(
    "/:id",
    { schema: getCollaborationByIdSchema },
    collaboration.fetchCollaboById
  );
  app.put(
    "/:id",
    { schema: updateCollaborationByIdSchema },
    collaboration.updateCollaboById
  );
  app.delete(
    "/:id",
    { schema: deleteCollaborationByIdSchema },
    collaboration.deleteCollaboById
  );
  app.get(
    "/goals/:goalId",
    { schema: getCollaborationsByGoalIDSchema },
    collaboration.fetchGoalCollaboBy
  );
  app.get(
    "/user/:userId",
    { schema: getCollaborationsByUserIDSchema },
    collaboration.fetchUserCollabo
  );
};

export default collaborationRoutes;
