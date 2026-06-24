import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import Subscription from "@/models/Subscription";
import crypto from "crypto";

function verifySignature(payload, signature) {
  const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET;
  if (!secret) return false;
  const hmac = crypto.createHmac("sha256", secret);
  const digest = hmac.update(payload).digest("hex");
  return crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(signature));
}

export async function POST(request) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-signature") ?? "";

  if (!verifySignature(rawBody, signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let event;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  await connectDB();

  const { meta, data } = event;
  const eventName = meta?.event_name;
  const customerEmail = data?.attributes?.user_email;

  if (!customerEmail) {
    return NextResponse.json({ ok: true });
  }

  const user = await User.findOne({ email: customerEmail });
  if (!user) return NextResponse.json({ ok: true });

  if (
    eventName === "subscription_created" ||
    eventName === "subscription_updated"
  ) {
    const status = data.attributes.status;
    const isActive = status === "active" || status === "on_trial";

    await User.findByIdAndUpdate(user._id, {
      plan: isActive ? "pro" : "free",
    });

    await Subscription.findOneAndUpdate(
      { userId: user._id },
      {
        externalId: data.id,
        status: isActive ? "active" : "cancelled",
        currentPeriodEnd: data.attributes.renews_at
          ? new Date(data.attributes.renews_at)
          : undefined,
      },
      { upsert: true }
    );
  }

  if (eventName === "subscription_cancelled" || eventName === "subscription_expired") {
    await User.findByIdAndUpdate(user._id, { plan: "free" });
    await Subscription.findOneAndUpdate(
      { userId: user._id },
      { status: eventName === "subscription_cancelled" ? "cancelled" : "expired" }
    );
  }

  return NextResponse.json({ ok: true });
}
