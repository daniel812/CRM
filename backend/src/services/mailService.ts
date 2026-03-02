import nodemailer from 'nodemailer';
import { env } from '../config/env';

const transporter = nodemailer.createTransport({
  host: env.smtp.host,
  port: env.smtp.port,
  secure: false,
  auth: env.smtp.user && env.smtp.pass ? { user: env.smtp.user, pass: env.smtp.pass } : undefined
});

export const sendTeamEmail = async (subject: string, text: string): Promise<void> => {
  if (!env.smtp.host || !env.smtp.user) return;
  await transporter.sendMail({
    from: env.smtp.user,
    to: env.smtp.user,
    subject,
    text
  });
};
