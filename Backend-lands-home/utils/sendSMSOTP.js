import twilio from "twilio";

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH);

export async function sendSMS(to, otp) {
  try {
    const message = await client.messages.create({
      body: `Your Lands&Homes OTP is ${otp}. Expires in ${process.env.OTP_EXP_MINUTES || 5} minutes.`,
      from: process.env.TWILIO_PHONE,   // must be a Twilio-verified phone number
      to: `+91${to}`,                   // make sure "phone" from req.body has no +91 already
    });
    console.log("SMS sent: ", message.sid);
    return true;
  } catch (error) {
    console.error("Error sending SMS OTP:", error);
    return false;
  }
}