import {
  CASErrorCode,
  CASErrorMessage,
  CASSuccessCode,
  CASSuccessMessage,
} from "../../enums";

export const goalInput = {
  $id: "goalInput",
  type: "object",
  // summary: "Input schema for creating or updating a goal",
  description: "Defines the required fields for creating or updating a goal.",
  properties: {
    title: { type: "string" },
    descriptio: { type: "string" },
    ownerId: { type: "string", format: "uuid" },
    privacy: { $ref: "Privacy#" },
    dueDate: { type: "string", format: "date-time" },
    status: { $ref: "GoalStatus#" },
  },
  required: ["title"],
};

export const goalExtras = {
  $id: "goalExtras",
  type: "object",
  // summary: "Additional properties for a goal",
  description: "Defines extra metadata and relationships for a goal.",
  properties: {
    id: {
      type: "string",
      format: "cuid",
    },
    // owner: { oneOf: [{ $ref: "userOutput#" }, { type: "null" }] },
    milestones: { oneOf: [{ type: "array" }, { type: "null" }] },
    todos: { oneOf: [{ type: "array" }, { type: "null" }] },
    reactions: { oneOf: [{ type: "array" }, { type: "null" }] },
    comments: { oneOf: [{ type: "array" }, { type: "null" }] },
    collaborators: {
      oneOf: [
        { type: "array", items: { $ref: "collaborationsOutput#" } },
        { type: "null" },
      ],
    },
    aiSuggestions: { oneOf: [{ type: "array" }, { type: "null" }] },
    nextSteps: { oneOf: [{ type: "array" }, { type: "null" }] },
    cellebrations: { oneOf: [{ type: "array" }, { type: "null" }] },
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
};

export const goalOutput = {
  $schema: "http://json-schema.org/draft-07/schema#",
  $id: "goalOutput",
  type: "object",
  // summary: "Output schema for a goal",
  description: "Defines the structure of the response for a goal.",
  allOf: [{ $ref: "goalInput#" }, { $ref: "goalExtras#" }],
};

export const createGoalSchema = {
  // $schema: "http://json-schema.org/draft-07/schema#",
  $id: "createGoalSchema",
  summary: "Creating a new goal",
  description: "Defines the structure for creating a new goal.",
  tags: ["goals"],
  security: [{ bearerAuth: [] }],
  body: { $ref: "goalInput#" },
  query: {
    type: "object",
    properties: {
      goalId: {
        type: "string",
        format: "uuid",
      },
    },
  },
  response: {
    201: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_CREATED },
            message: { example: CASSuccessMessage.DATA_CREATED },
            status: { example: "success" },
            data: { $ref: "goalOutput#" },
          },
        },
      ],
    },
    400: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.MISSING_REQUIRED_FIELD },
            message: { example: CASErrorMessage.MISSING_REQUIRED_FIELD },
            status: { example: "error" },
            statusCode: { example: 400 },
          },
        },
      ],
    },
    401: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.UNAUTHORIZED_ACCESS },
            message: { example: CASErrorMessage.UNAUTHORIZED_ACCESS },
            status: { example: "error" },
            statusCode: { example: 401 },
          },
        },
      ],
    },
  },
};

export const getUserGoalSchema = {
  $schema: "http://json-schema.org/draft-07/schema#",
  $id: "getUserGoalSchema",
  summary: "Fetch all goals of the authenticated user",
  description:
    "Defines the structure for fetching all goals of the authenticated user.",
  security: [{ bearerAuth: [] }],
  tags: ["goals"],
  response: {
    200: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_RETRIEVED },
            message: { example: CASSuccessMessage.DATA_RETRIEVED },
            status: { example: "success" },
            data: { type: "array", items: { $ref: "goalOutput#" } },
          },
        },
      ],
    },
    401: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.UNAUTHORIZED_ACCESS },
            message: { example: CASErrorMessage.UNAUTHORIZED_ACCESS },
            status: { example: "error" },
            statusCode: { example: 401 },
          },
        },
      ],
    },
  },
};

export const getGoalByIDSchema = {
  $schema: "http://json-schema.org/draft-07/schema#",
  $id: "getGoalByIDSchema",
  summary: "Fetch a single goal by its ID",
  description:
    "Defines the structure for fetching a single goal by its unique identifier.",
  tags: ["goals"],
  security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    properties: {
      goalId: {
        type: "string",
        format: "uuid",
        description: "An id of a goal to retrive",
      },
    },
    required: ["goalId"],
  },
  response: {
    200: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_RETRIEVED },
            message: { example: CASSuccessMessage.DATA_RETRIEVED },
            status: { example: "success" },
            data: { oneOf: [{ $ref: "goalOutput#" }, { type: "null" }] },
          },
        },
      ],
    },
    401: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.UNAUTHORIZED_ACCESS },
            message: { example: CASErrorMessage.UNAUTHORIZED_ACCESS },
            status: { example: "error" },
            statusCode: { example: 401 },
          },
        },
      ],
    },
  },
};

export const deleteGoalByIDSchema = {
  $schema: "http://json-schema.org/draft-07/schema#",
  $id: "deleteGoalByIDSchema",
  summary: "Delete a goal by its ID",
  description:
    "Defines the structure for deleting a goal by its unique identifier.",
  security: [{ bearerAuth: [] }],
  tags: ["goals"],
  params: {
    type: "object",
    properties: {
      goalId: {
        type: "string",
        format: "uuid",
        description: "An id of a goal to delete",
      },
    },
    required: ["goalId"],
  },
  response: {
    200: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_DELETED },
            message: { example: CASSuccessMessage.DATA_DELETED },
            status: { example: "success" },
            data: { oneOf: [{ $ref: "goalOutput#" }, { type: "null" }] },
          },
        },
      ],
    },
    401: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.UNAUTHORIZED_ACCESS },
            message: { example: CASErrorMessage.UNAUTHORIZED_ACCESS },
            status: { example: "error" },
            statusCode: { example: 401 },
          },
        },
      ],
    },
  },
};

export const updateGoalByIDSchema = {
  $schema: "http://json-schema.org/draft-07/schema#",
  $id: "updateGoalByIDSchema",
  summary: "Update a goal by its ID",
  description:
    "Defines the structure for updating the details of a goal by its unique identifier.",
  tags: ["goals"],
  security: [{ bearerAuth: [] }],
  body: { $ref: "goalInput#" },
  params: {
    type: "object",
    properties: {
      goalId: {
        type: "string",
        format: "uuid",
        description: "An id of a goal to delete",
      },
    },
    required: ["goalId"],
  },
  response: {
    200: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_UPDATED },
            message: { example: CASSuccessMessage.DATA_UPDATED },
            status: { example: "success" },
            data: { oneOf: [{ $ref: "goalOutput#" }, { type: "null" }] },
          },
        },
      ],
    },
    401: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.UNAUTHORIZED_ACCESS },
            message: { example: CASErrorMessage.UNAUTHORIZED_ACCESS },
            status: { example: "error" },
            statusCode: { example: 401 },
          },
        },
      ],
    },
  },
};

export const fetchGoalsFeedSchema = {
  $schema: "http://json-schema.org/draft-07/schema#",
  $id: "fetchGoalsFeedSchema",
  summary: "Fetch goals for the public feed",
  description:
    "Defines the structure for fetching goals to display on the public feed.",
  tags: ["goals"],
  security: [{ bearerAuth: [] }],
  query: {
    type: "object",
    properties: {
      visibility: {
        $ref: "Privacy#",
      },
      cursorId: {
        type: "string",
        format: "uuid",
        description: "",
      },
      status: {
        $ref: "GoalStatus#",
        description: "Filter goals by their status.",
      },
      limit: {
        type: "integer",
        minimum: 1,
        description: "Number of results to return.",
      },
    },
  },
  response: {
    200: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_RETRIEVED },
            message: { example: CASSuccessMessage.DATA_RETRIEVED },
            status: { example: "success" },
            data: {
              oneOf: [
                { type: "array", items: { $ref: "goalOutput#" } },
                { type: "null" },
              ],
            },
          },
        },
      ],
    },
    401: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.UNAUTHORIZED_ACCESS },
            message: { example: CASErrorMessage.UNAUTHORIZED_ACCESS },
            status: { example: "error" },
            statusCode: { example: 401 },
          },
        },
      ],
    },
  },
};

export const fetchGoalsPublicSchema = {
  $schema: "http://json-schema.org/draft-07/schema#",
  $id: "fetchGoalsPublicSchema",
  summary: "Fetch public goals for unauthenticated users",
  description:
    "Defines the structure for fetching public goals accessible to unauthenticated users.",
  tags: ["goals"],
  query: {
    type: "object",
    properties: {
      cursorId: {
        type: "string",
        format: "uuid",
        description: "",
      },
      status: {
        $ref: "GoalStatus#",
        description: "Filter goals by their status.",
      },
      limit: {
        type: "integer",
        minimum: 1,
        description: "Number of results to return.",
      },
    },
    required: ["cursorId"],
  },
  response: {
    200: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_RETRIEVED },
            message: { example: CASSuccessMessage.DATA_RETRIEVED },
            status: { example: "success" },
            data: {
              oneOf: [
                { type: "array", items: { $ref: "goalOutput#" } },
                { type: "null" },
              ],
            },
          },
        },
      ],
    },
  },
};

export const fetchGoalsByUserIdSchema = {
  $schema: "http://json-schema.org/draft-07/schema#",
  $id: "fetchGoalsByUserIdSchema",
  summary: "Fetch goals of a specific user",
  description:
    "Defines the structure for fetching goals associated with a specific user.",
  tags: ["goals"],
  security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    properties: {
      userId: {
        type: "string",
        format: "uuid",
      },
    },
    required: ["userId"],
  },
  query: {
    type: "object",
    properties: {
      visibility: {
        $ref: "Privacy#",
      },
      cursorId: {
        type: "string",
        format: "uuid",
        description: "",
      },
      status: {
        $ref: "GoalStatus#",
        description: "Filter goals by their status.",
      },
      limit: {
        type: "integer",
        minimum: 1,
        description: "Number of results to return.",
      },
    },
  },
  response: {
    200: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_DELETED },
            message: { example: CASSuccessMessage.DATA_DELETED },
            status: { example: "success" },
            data: {
              oneOf: [
                { type: "array", items: { $ref: "goalOutput#" } },
                { type: "null" },
              ],
            },
          },
        },
      ],
    },
    401: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.UNAUTHORIZED_ACCESS },
            message: { example: CASErrorMessage.UNAUTHORIZED_ACCESS },
            status: { example: "error" },
            statusCode: { example: 401 },
          },
        },
      ],
    },
  },
};

export const fetchUsersGoalsPublicSchema = {
  $schema: "http://json-schema.org/draft-07/schema#",
  $id: "fetchUsersGoalsPublicSchema",
  summary: "Fetch a user's public goals for unauthenticated users",
  description:
    "Defines the structure for fetching public goals of a specific user accessible to unauthenticated users.",
  tags: ["goals"],
  params: {
    type: "object",
    properties: {
      userId: {
        type: "string",
        format: "uuid",
      },
    },
    required: ["userId"],
  },
  query: {
    type: "object",
    properties: {
      cursorId: {
        type: "string",
        format: "uuid",
        description: "",
      },
      status: {
        $ref: "GoalStatus#",
        description: "Filter goals by their status.",
      },
      limit: {
        type: "integer",
        minimum: 1,
        description: "Number of results to return.",
      },
    },
  },
  response: {
    200: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_RETRIEVED },
            message: { example: CASSuccessMessage.DATA_RETRIEVED },
            status: { example: "success" },
            data: {
              oneOf: [
                { type: "array", items: { $ref: "goalOutput#" } },
                { type: "null" },
              ],
            },
          },
        },
      ],
    },
  },
};

export const fetchSinglGoalPublicSchema = {
  $schema: "http://json-schema.org/draft-07/schema#",
  $id: "fetchSinglGoalPublicSchema",
  summary: "Fetch a single public goal for unauthenticated users",
  description:
    "Defines the structure for fetching a single public goal accessible to unauthenticated users.",
  tags: ["goals"],
  params: {
    type: "object",
    properties: {
      goalId: {
        type: "string",
        format: "uuid",
      },
    },
    required: ["goalId"],
  },
  response: {
    200: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_RETRIEVED },
            message: { example: CASSuccessMessage.DATA_RETRIEVED },
            status: { example: "success" },
            data: { $ref: "goalOutput#" },
          },
        },
      ],
    },
  },
};
