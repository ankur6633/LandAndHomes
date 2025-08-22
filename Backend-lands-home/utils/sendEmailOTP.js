import nodemailer from "nodemailer";

// Use Gmail service with App Password
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,       // Your Gmail address
    pass: process.env.EMAIL_PASS,       // 16-character App Password
  },
  logger: true,
  debug: true,
});

export async function sendEmail(to, otp) {
  try {
    const mailOptions = {
      from: `"Lands&Homes" <${process.env.EMAIL_USER}>`,
      to,
      subject: "Verify your Email",
      text: `Your OTP is ${otp}. It expires in ${process.env.OTP_EXP_MINUTES || 5} minutes.`,
      html: `<p>Your OTP is <b>${otp}</b>. It expires in <b>${process.env.OTP_EXP_MINUTES || 5} minutes</b>.</p>`,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent:", info.response);
    return { success: true, info };
  } catch (error) {
    console.error("❌ Error sending email OTP:", error.message);
    return { success: false, error: error.message };
  }
}



