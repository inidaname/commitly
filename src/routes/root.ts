import { mainHandler } from "../handlers/main-handler";
import {
  getMainStatsSchema,
  getMainMilestoneSchema,
  categoriesSchema,
} from "../utils/schema/model/landing-schema";

const RootRoute: PluginType = async (fastify, opts) => {
  const hanlder = mainHandler(fastify);
  fastify.get("/heath", async function (request: any, reply: any) {
    return { root: true };
  });

  fastify.get(
    "/progress",
    { preHandler: [fastify.authenticate], schema: getMainStatsSchema },
    hanlder.getProgressStat
  );

  fastify.get(
    "/list-milestones",
    { schema: getMainMilestoneSchema, preHandler: [fastify.authenticate] },
    hanlder.getMilestonesList
  );

  fastify.get(
    "/categories",
    { schema: categoriesSchema },
    hanlder.getCategories
  );
};

export default RootRoute;
