import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

const hasMongo = !!process.env.MONGODB_URI;

async function getDbUser(email, userData) {
  if (!hasMongo) return null;
  const { connectDB } = await import("./mongodb.js");
  const { default: User } = await import("../models/User.js");
  await connectDB();
  const existing = await User.findOne({ email });
  if (!existing) {
    return await User.create({ ...userData, plan: "free" });
  }
  return existing;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      try {
        await getDbUser(user.email, {
          email: user.email,
          name: user.name,
          image: user.image,
        });
      } catch (err) {
        console.warn("[auth] DB unavailable, signing in without DB:", err.message);
      }
      return true;
    },
    async session({ session }) {
      try {
        const dbUser = await getDbUser(session.user.email, {
          email: session.user.email,
          name: session.user.name,
          image: session.user.image,
        });
        if (dbUser) {
          session.user.id = dbUser._id.toString();
          session.user.plan = dbUser.plan;
        } else {
          session.user.id = session.user.email;
          session.user.plan = "free";
        }
      } catch {
        session.user.id = session.user.email;
        session.user.plan = "free";
      }
      return session;
    },
  },
  pages: { signIn: "/" },
});
