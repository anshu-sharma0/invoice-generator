import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

import { connectToDatabase } from "@/lib/db/mongodb";
import { authConfig } from "@/lib/auth/auth.config";
import { signInSchema } from "@/lib/auth/schemas";
import { verifyPassword } from "@/lib/auth/password";
import { UserModel } from "@/models/User";

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  session: {
    strategy: "jwt",
  },
  providers: [
    Credentials({
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      async authorize(credentials) {
        const parsedCredentials = signInSchema.safeParse(credentials);

        if (!parsedCredentials.success) {
          return null;
        }

        const { email, password } = parsedCredentials.data;

        await connectToDatabase();

        const user = await UserModel.findOne({
          email: email.toLowerCase(),
        }).lean();

        if (!user?.passwordHash) {
          return null;
        }

        const isValidPassword = await verifyPassword(password, user.passwordHash);

        if (!isValidPassword) {
          return null;
        }

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          phone: user.phone ?? "",
          image: user.image ?? "",
        };
      },
    }),
  ],
});
