import { auth } from "@/lib/auth";

export async function proxy(request) {
  return auth(request);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
