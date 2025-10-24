import StatusCode from "status-code-enum";
import fp from "fastify-plugin";
import { CASErrorCode, CASErrorMessage } from "../utils/enums";

const createRequiredFieldsValidator: ValidationPlugin = (schema) => {
  return (request, reply, done) => {
    console.log(schema);
    const body = {
      ...(request.body as Record<string, any>),
      ...(request.query as Record<string, any>),
      ...(request.params as Record<string, any>),
    };
    for (const field of schema as string[]) {
      if (
        !(field in body) ||
        body[field] === undefined ||
        body[field] === null ||
        (body[field] as string).trim() === ""
      ) {
        reply.code(StatusCode.ClientErrorBadRequest).send({
          code: CASErrorCode.MISSING_REQUIRED_FIELD,
          message: CASErrorMessage.MISSING_REQUIRED_FIELD,
          status: "error",
          data: null,
        });
        return reply;
      }
    }
    done();
  };
};

const createInvalidFieldsHandler: ValidationPlugin = (schema) => {
  return async (request, reply) => {
    const body = {
      ...(request.body as Record<string, any>),
      ...(request.query as Record<string, any>),
      ...(request.params as Record<string, any>),
    };
    const invalidFields = Object.keys(body).filter(
      (key) => !schema.includes(key)
    );
    if (invalidFields.length > 0) {
      reply.code(StatusCode.ClientErrorBadRequest).send({
        code: CASErrorCode.INVALID_FIELD_FORMAT,
        message: CASErrorMessage.INVALID_FIELD_FORMAT,
        status: "error",
        data: null,
      });
      return reply;
    }
  };
};

export default fp(async function (fastify, opts) {
  fastify.decorate("requiredFields", createRequiredFieldsValidator);
  fastify.decorate("invalidFields", createInvalidFieldsHandler);
});
