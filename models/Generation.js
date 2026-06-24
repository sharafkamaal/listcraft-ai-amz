import mongoose from "mongoose";

const GenerationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    input: {
      productName: String,
      category: String,
      keyFeatures: String,
      targetAudience: String,
      brand: String,
    },
    output: {
      title: String,
      bulletPoints: [String],
      description: String,
      keywords: String,
    },
    model: { type: String, default: "claude-sonnet-4-6" },
    tokensUsed: { type: Number, default: 0 },
    costEstimate: { type: Number, default: 0 },
  },
  { timestamps: true }
);

GenerationSchema.index({ userId: 1, createdAt: -1 });

export default mongoose.models.Generation || mongoose.model("Generation", GenerationSchema);
