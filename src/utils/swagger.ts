import { SwaggerOptions } from "@fastify/swagger";
import { FastifyRegisterOptions } from "fastify";

export const swaggerOption: FastifyRegisterOptions<SwaggerOptions> = {
  prefix: "/docs",
  openapi: {
    openapi: "3.0.0",
    info: {
      title: "Commitly API",
      description:
        "This commitly api is built to serve the frontend application",
      version: "0.0.1",
      contact: {
        email: "hello@mainheart.co",
        name: "Mainheart Ltd",
        url: "https://www.mainheart.co",
      },
    },

    servers: [
      {
        url: "https://stagingapi.commitly.io/",
        description: "Staging server",
      },
      {
        url: "http://localhost:3011",
        description: "Development server",
      },
    ],
    tags: [
      { name: "auth", description: "Auth related end-points" },
      { name: "user", description: "User related end-points" },
      { name: "goals", description: "Device management end-points" },
      { name: "todos", description: "Device management end-points" },
    ],
    components: {
      securitySchemes: {
        bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
      },
    },
  },
};
