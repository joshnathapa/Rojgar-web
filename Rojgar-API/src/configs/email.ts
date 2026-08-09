import nodemailer from "nodemailer";
import { EMAIL_USER, EMAIL_PASS } from "./constant";

export const transporter = nodemailer.createTransport({
    service: "gmail", // using Gmail's SMTP service
    auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS, // must be a Gmail App Password, not the account password
    },
});

export const sendEmail = async (to: string, subject: string, html: string) => {
    const mailOptions = {
        from: `Rojgar <${EMAIL_USER}>`,
        to,
        subject,
        html,
    };
    await transporter.sendMail(mailOptions);
};
