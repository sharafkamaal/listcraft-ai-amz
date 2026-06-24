import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { generateListing } from "@/lib/llm";
import Generation from "@/models/Generation";
import Usage from "@/models/Usage";
import User from "@/models/User";

const FREE_LIMIT = 5;

export async function POST(request) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const body = await request.json();
    const { productName, category, keyFeatures, targetAudience, brand } = body;

    if (!productName || !category || !keyFeatures) {
      return NextResponse.json(
        { error: "productName, category, and keyFeatures are required" },
        { status: 400 }
      );
    }

    await connectDB();

    // Always look up by email — safe even if session.user.id is an email string
    let dbUser = await User.findOne({ email: session.user.email });
    if (!dbUser) {
      dbUser = await User.create({
        email: session.user.email,
        name: session.user.name,
        image: session.user.image,
        plan: "free",
      });
    }

    // Usage enforcement for free tier
    if (dbUser.plan === "free") {
      const period = new Date().toISOString().slice(0, 7);
      const usage = await Usage.findOne({ userId: dbUser._id, period });
      if (usage && usage.count >= FREE_LIMIT) {
        return NextResponse.json(
          {
            error: `Free tier limit reached (${FREE_LIMIT} per month). Upgrade to Pro for unlimited generations.`,
            upgradeRequired: true,
          },
          { status: 402 }
        );
      }
    }

    const { output, tokensUsed, costEstimate, model } = await generateListing({
      productName,
      category,
      keyFeatures,
      targetAudience,
      brand,
    });

    // Persist generation
    const generation = await Generation.create({
      userId: dbUser._id,
      input: { productName, category, keyFeatures, targetAudience, brand },
      output,
      model,
      tokensUsed,
      costEstimate,
    });

    // Increment usage counter
    const period = new Date().toISOString().slice(0, 7);
    await Usage.findOneAndUpdate(
      { userId: dbUser._id, period },
      { $inc: { count: 1 } },
      { upsert: true }
    );

    return NextResponse.json({ id: generation._id, output });
  } catch (error) {
    console.error("[/api/generate]", error);
    return NextResponse.json(
      { error: error.message || "Generation failed" },
      { status: 500 }
    );
  }
}
