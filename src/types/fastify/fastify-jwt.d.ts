export {};

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: {
      id: string;
      userType: "User";
    };
    user: {
      id: string;
      userType: "User";
    };
  }
}
