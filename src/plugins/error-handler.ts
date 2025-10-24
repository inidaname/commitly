const errorHandler: PluginType = async (fastify) => {
  fastify.setErrorHandler((error, request, reply) => {
    fastify.log.error(error);

    reply.status(error.statusCode || 500).send({
      error: error.message || "Internal Server Error",
    });
  });
};

export default errorHandler;
