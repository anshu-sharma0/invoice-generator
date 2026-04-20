import type { NextAuthConfig } from "next-auth";

import { DEFAULT_LOGIN_REDIRECT, isAuthRoute, isProtectedRoute } from "@/lib/auth/routes";

export const authConfig = {
  pages: {
    signIn: "/sign-in",
  },
  callbacks: {
    authorized({ auth, request }) {
      const isLoggedIn = Boolean(auth?.user);
      const { pathname } = request.nextUrl;

      if (isProtectedRoute(pathname)) {
        return isLoggedIn;
      }

      if (isAuthRoute(pathname) && isLoggedIn) {
        return Response.redirect(new URL(DEFAULT_LOGIN_REDIRECT, request.nextUrl));
      }

      return true;
    },
    jwt({ token, user }) {
      if (user) {
        token.userId = user.id;
        token.phone = user.phone ?? "";
      }

      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.userId as string;
        session.user.phone = (token.phone as string | undefined) ?? "";
      }

      return session;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
