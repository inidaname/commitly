import {
  CASErrorCode,
  CASErrorMessage,
  CASSuccessCode,
  CASSuccessMessage,
} from "../../enums";

export const userInput = {
  $id: "userInput",
  type: "object",
  properties: {
    email: { type: "string", format: "email" },
    username: { type: "string" },
    password: { type: "string", format: "password" },
    bio: { type: "string" },
    avatarUrl: { type: "string" },
  },
  required: ["email", "username", "password"],
};

export const userExtras = {
  $id: "userExtras",
  type: "object",
  properties: {
    id: {
      type: "string",
      format: "cuid",
    },
    goals: {
      oneOf: [
        { type: "array", items: { $ref: "goalOutput#" } },
        { type: "null" },
      ],
    },
    collaborations: {
      oneOf: [
        { type: "array", items: { $ref: "collaborationsOutput#" } },
        { type: "null" },
      ],
    },
    reactions: { oneOf: [{ type: "array" }, { type: "null" }] },
    comments: { oneOf: [{ type: "array" }, { type: "null" }] },
    followers: { oneOf: [{ type: "array" }, { type: "null" }] },
    following: { oneOf: [{ type: "array" }, { type: "null" }] },
    achievements: { oneOf: [{ type: "array" }, { type: "null" }] },
    streaks: { oneOf: [{ type: "array" }, { type: "null" }] },
    celebrations: { oneOf: [{ type: "array" }, { type: "null" }] },
    totalPoint: { type: "number" },
    Points: { oneOf: [{ type: "array" }, { type: "null" }] },
    Profile: {
      type: "object",
      properties: {
        id: { type: "string", format: "uuid" },
        userId: { type: "string", format: "uuid" },
        avatarUrl: { type: "string" },
        bio: { type: "string" },
        fullName: { type: "string" },
        location: { type: "string" },
        website: { type: "string" },
        createdAt: { type: "string", format: "date-time" },
        updatedAt: { type: "string", format: "date-time" },
      },
    },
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

export const userOutput = {
  $id: "userOutput",
  type: "object",
  allOf: [{ $ref: "userInput#" }, { $ref: "userExtras#" }],
};

export const userSchema = {
  $id: "userSchema",
  body: { $ref: "userInput#" },
  tags: ["auth"],
  response: {
    201: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.ACCOUNT_CREATED },
            message: { example: CASSuccessMessage.ACCOUNT_CREATED },
            status: { example: "success" },
            // data: { $ref: "userOutput#" },
            token: {
              type: "string",
              example:
                "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30",
            },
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
  },
};

export const loginInput = {
  $id: "loginInput",
  type: "object",
  properties: {
    email: { type: "string", format: "email" },
    password: { type: "string", format: "password" },
  },
  required: ["password", "email"],
};

export const loginSchema = {
  $id: "loginSchema",
  tags: ["auth"],
  body: { $ref: "loginInput#" },
  response: {
    200: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.LOGIN_SUCCESSFUL },
            message: { example: CASSuccessMessage.LOGIN_SUCCESSFUL },
            status: { example: "success" },
            token: {
              type: "string",
              example:
                "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30",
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

export const forgotPassword = {
  $id: "forgotPasswordSchema",
  tags: ["auth"],
  body: {
    type: "object",
    properties: {
      detail: {
        type: "string",
        description: "user email or phone number to identify the user",
      },
    },
    required: ["detail"],
  },
  response: {
    200: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.PASSWORD_RESET },
            message: { example: CASSuccessMessage.PASSWORD_RESET },
            status: { example: "success" },
            data: { $ref: "passwordToken#" },
          },
        },
      ],
    },
    400: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.USER_NOT_FOUND },
            message: { example: CASErrorMessage.USER_NOT_FOUND },
            status: { example: "error" },
            statusCode: { example: 400 },
          },
        },
      ],
    },
  },
};

export const passwordToken = {
  $id: "passwordToken",
  type: "object",
  allOf: [{ $ref: "base#" }, { $ref: "timestamps#" }],
  properties: {
    token: { type: "string", format: "token" },
    User: { $ref: "userOutput#" },
    status: { $ref: "PasswordTokenStatus#" },
    expiresAt: { type: "string", format: "date-time" },
  },
};

export const passwordTokenSchema = {
  $id: "passwordTokenSchema",
  tags: ["auth"],
  params: {
    type: "object",
    properties: {
      token: {
        type: "string",
        description: "a generated token sent to the user email",
      },
    },
    required: ["token"],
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
            data: { $ref: "passwordToken#" },
          },
        },
      ],
    },
    400: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.USER_NOT_FOUND },
            message: { example: CASErrorMessage.USER_NOT_FOUND },
            status: { example: "error" },
            statusCode: { example: 400 },
          },
        },
      ],
    },
  },
};

export const otpSchema = {
  $id: "otpSchema",
  tags: ["auth"],
  params: {
    type: "object",
    properties: {
      token: {
        type: "string",
        description: "a generated token sent to the user email",
      },
    },
    required: ["token"],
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
          },
        },
      ],
    },
    400: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.USER_NOT_FOUND },
            message: { example: CASErrorMessage.USER_NOT_FOUND },
            status: { example: "error" },
            statusCode: { example: 400 },
          },
        },
      ],
    },
  },
};
