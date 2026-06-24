import mongoose from "mongoose";

const UsageSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    period: { type: String, required: true }, // "2024-01" format
    count: { type: Number, default: 0 },
  },
  { timestamps: true }
);

UsageSchema.index({ userId: 1, period: 1 }, { unique: true });

export default mongoose.models.Usage || mongoose.model("Usage", UsageSchema);
