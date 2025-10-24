import { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import nodemailer from "nodemailer";

type MailPlugin = FastifyPluginAsync<NodemailerPluginOptions>;

const nodemailerPlugin: MailPlugin = async (fastify, options) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.example.com",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === "true", // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER || "your-email@example.com",
      pass: process.env.SMTP_PASS || "your-email-password",
    },
  });

  fastify.decorate("nodemailer", transporter);
};

export default fp(nodemailerPlugin);
