import mongoose from "mongoose";

const SubscriptionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    provider: { type: String, default: "lemonsqueezy" },
    externalId: { type: String },
    status: { type: String, enum: ["active", "cancelled", "past_due", "expired"], default: "active" },
    currentPeriodEnd: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.models.Subscription || mongoose.model("Subscription", SubscriptionSchema);
