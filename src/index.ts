import { join } from "path";
import AutoLoad from "@fastify/autoload";
// import swagger from "@fastify/swagger";
import cors from "@fastify/cors";
import apiReference from "@scalar/fastify-api-reference";
import { swaggerOption } from "./utils/swagger";
import fastifySwagger from "@fastify/swagger";
// import fastifySwaggerUi from "@fastify/swagger-ui";
import loadSchemas from "./helpers/load-schema";
const schemaDir = join(__dirname, "./utils/schema");

const app: PluginType = async (fastify, options) => {
  fastify.setValidatorCompiler(() => {
    return () => true; // no-op validator
  });

  fastify.setSerializerCompiler(() => {
    return (data) => JSON.stringify(data); // no-op serializer
  });

  void fastify.register(AutoLoad, {
    dir: join(__dirname, "plugins"),
    options,
  });

  // fastify.register(swagger, swaggerOption);
  fastify.register(cors, {
    origin: "*",
    methods: ["GET", "HEAD", "POST", "PUT", "PATCH"],
  });

  fastify.register(fastifySwagger, swaggerOption);
  loadSchemas(fastify, schemaDir);

  fastify.register(apiReference, {
    routePrefix: "/documentation",
    configuration: {
      metaData: {
        title: "Commitly API reference Page",
        description: "My page page",
        ogDescription: "Still about my my page",
        ogTitle: "Page title",
        ogImage: "https://example.com/image.png",
        twitterCard: "summary_large_image",
      },
      hideModels: true,
      defaultHttpClient: {
        targetKey: "node",
        clientKey: "fetch",
      },
      authentication: {
        preferredSecurityScheme: "bearerAuth",
      },
      theme: "bluePlanet",
    },
    uiConfig: {
      docExpansion: "list",
      deepLinking: false,
    },
  });

  // This loads all plugins defined in routes
  // define your routes in one of these
  fastify.register(AutoLoad, {
    dir: join(__dirname, "routes"),
    dirNameRoutePrefix: true,
    options,
  });
};

export default app;
