// import { FastifySchema } from "fastify";

const response = {
  description: "Successful response",
  type: "object",
  $id: "response",
  properties: {
    message: { type: "string" },
    status: {
      type: "string",
      enum: ["success", "warning", "error"],
    },
    code: { type: "string" },
  },
};

export const statusRouteSchema = {
  description: "Base url for testing server status",
  tags: [],
  $id: "statusReportSchema",
  summary: "Root",
  response: {
    200: response,
  },
};

// export * from "./auth.schema";
// export * from "./user.schema";
