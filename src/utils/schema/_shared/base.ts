export const baseSchema = {
  $id: "base",
  type: "object",
  properties: {
    id: {
      type: "string",
      format: "uuid",
    },
  },
};

export const successResponse = {
  $id: "successResponse",
  type: "object",
  properties: {
    code: { type: "string" },
    message: { type: "string" },
    status: { $ref: "ResponseStatus#" },
    data: {}, // This will be overridden by specific schemas
  },
};

export const errorResponse = {
  $id: "errorResponse",
  type: "object",
  properties: {
    code: { type: "string" },
    statusCode: { type: "number" },
    status: { $ref: "ResponseStatus#" },
    message: { type: "string" },
  },
};

export const timeStampSchema = {
  $id: "timestamps",
  type: "object",
  properties: {
    createdAt: {
      type: "string",
      format: "date-time",
      description: "Auto-generated creation timestamp",
    },
    updatedAt: {
      type: "string",
      format: "date-time",
      description: "Auto-updated modification timestamp",
    },
  },
  // definitions: {
  // CreatedAt: {
  //   type: "string",
  //   format: "date-time",
  //   description: "Auto-generated creation timestamp",
  // },
  // UpdatedAt: {
  //   type: "string",
  //   format: "date-time",
  //   description: "Auto-updated modification timestamp",
  // },
  // Timestamps: {
  //   type: "object",
  //   properties: {
  //     createdAt: {
  //       type: "string",
  //       format: "date-time",
  //       description: "Auto-generated creation timestamp",
  //     },
  //     updatedAt: {
  //       type: "string",
  //       format: "date-time",
  //       description: "Auto-updated modification timestamp",
  //     },
  //   },
  // required: ["createdAt", "updatedAt"],
  // },
  // },
};
