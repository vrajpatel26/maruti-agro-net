
import { transporter } from "./mailer";

async function testMailer() {
  try {
    await transporter.verify();
    console.log("Gmail SMTP connection successful!");
  } catch (error) {
    console.error("Gmail SMTP connection failed:", error);
  }
}

testMailer();
