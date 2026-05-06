import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export const sendVerificationEmail = async (email: string, token: string) => {
  try {
    const verificationLink = `${process.env.BACKEND_URL}/api/auth/v1/verify?token=${token}`;
    await transporter.sendMail({
      from: `"${process.env.APP_NAME}" <${process.env.SMTP_FROM}>`,
      to: email,
      subject: "Email Verification",
      text: `Welcome to ${process.env.APP_NAME}!\n\nYour verification token is: ${token}\nOr click this link to verify: ${verificationLink}`,
      html: `<h1>Welcome to ${process.env.APP_NAME}!</h1><p>Your verification token is: <b>${token}</b></p><p>Or <a href="${verificationLink}">click here to verify your account</a>.</p>`,
    });
  } catch (error) {
    console.error("Error sending email:", error);
  }
};
