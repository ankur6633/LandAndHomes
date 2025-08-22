import Otp from "../models/Otp.js";
// import { upsertOtp } from "../services/otpService.js"; // maan lo OTP save karne wali service hai


function generate4Digit() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

function expiryDate() {
  const minutes = Number(process.env.OTP_EXP_MINUTES || 5);
  return new Date(Date.now() + minutes * 60 * 1000);
}

async function upsertOtp({ contact, type }) {
  const code = generate4Digit();
  console.log(code);
  const expiresAt = expiryDate();

  const doc = await Otp.findOneAndUpdate(
    { contact, type, verified: false },
    { code, expiresAt, attempts: 0 },
    { new: true, upsert: true }
  );
  return { doc, code, expiresAt };
}



export async function sendOtpEmail(req, res) {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, error: "email required" });
    }

    const { doc, code, expiresAt } = await upsertOtp({
      contact: email,
      type: "email",
    });

    // import utility
    const { sendEmail } = await import("../utils/sendEmailOTP.js");
    console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_PASS:", process.env.EMAIL_PASS ? "Loaded ✅" : "Missing ❌");


    const result = await sendEmail(email, code);

    if (!result.success) {
      return res.status(500).json({ success: false, error: "failed to send email" });
    }

    return res.json({
      success: true,
      contact: email,
      type: "email",
      expiresAt,
    });
  } catch (e) {
    console.error("Error in sendOtpEmail:", e);
    return res.status(500).json({ success: false, error: "failed to send email otp" });
  }
}

export async function sendOtpPhone(req, res) {
  try {
    const { phone } = req.body;
    if (!phone) {
      return res.status(400).json({ success: false, error: "phone required" });
    }

    const { doc, code, expiresAt } = await upsertOtp({
      contact: phone,
      type: "phone",
    });

    // import SMS util
    const { sendSMS } = await import("../utils/sendSMSOTP.js");

    // send SMS (pass phone + code)
    const sent = await sendSMS(phone, code);

    if (!sent) {
      return res.status(500).json({ success: false, error: "failed to send sms" });
    }

    return res.json({
      success: true,
      contact: phone,
      type: "phone",
      expiresAt,
    });
  } catch (e) {
    console.error("Error in sendOtpPhone:", e);
    return res.status(500).json({ success: false, error: "failed to send phone otp" });
  }
}

export async function verifyOtp(req, res) {
  try {
    const { contact, type, otp } = req.body;
    if (!contact || !type || !otp) {
      return res.status(400).json({ success: false, error: "contact, type, otp required" });
    }

    const maxAttempts = Number(process.env.MAX_OTP_ATTEMPTS || 5);

    const doc = await Otp.findOne({ contact, type, verified: false }).sort({ createdAt: -1 });

    if (!doc) {
      return res.status(400).json({ success: false, error: "otp not found. resend again" });
    }

    if (doc.expiresAt < new Date()) {
      return res.status(400).json({ success: false, error: "otp expired" });
    }

    if (doc.attempts >= maxAttempts) {
      return res.status(429).json({ success: false, error: "too many attempts" });
    }

    if (doc.code !== otp) {
      doc.attempts += 1;
      await doc.save();
      return res.status(400).json({ success: false, error: "invalid otp" });
    }

    doc.verified = true;
    await doc.save();

    // place to create/find user and issue a session/JWT if you want
    return res.json({ success: true, message: "otp verified" });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ success: false, error: "otp verification failed" });
  }
}
