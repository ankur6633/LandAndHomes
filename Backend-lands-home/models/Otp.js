import mongoose from "mongoose";

const OtpSchema = new mongoose.Schema(
  {
    contact: { type: String, required: true, index: true },           
    type: { type: String, enum: ["email", "phone"], required: true },
    code: { type: String, required: true },                            
    attempts: { type: Number, default: 0 },
    verified: { type: Boolean, default: false },
    expiresAt: { type: Date, required: true }   // 🔥 removed index: true
  },
  { timestamps: true }
);

// TTL index for auto-cleanup
OtpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model("Otp", OtpSchema);
