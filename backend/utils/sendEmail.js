// // utils/sendEmail.js
// const nodemailer = require("nodemailer");

// const transporter = nodemailer.createTransport({
//   host: process.env.SMTP_HOST, // e.g. smtp.gmail.com for Gmail (with app password)
//   port: process.env.SMTP_PORT || 587,
//   secure: process.env.SMTP_SECURE === "true", // true for 465, false for 587
//   auth: {
//     user: process.env.SMTP_USER,
//     pass: process.env.SMTP_PASS,
//   },
// });

// async function sendEmail({ to, subject, html, text }) {
//   const info = await transporter.sendMail({
//     from: process.env.SMTP_FROM || `"CopyMate" <${process.env.SMTP_USER}>`,
//     to,
//     subject,
//     text,
//     html,
//   });
//   console.log("📧 Email sent: %s", info.messageId);
//   return info;
// }

// module.exports = sendEmail;

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function sendEmail({ to, subject, html }) {
  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to,
    subject,
    html,
  });
}

module.exports = sendEmail;
