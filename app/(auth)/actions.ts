"use server";

import { AuthError } from "next-auth";

import { signIn } from "@/auth";
import { DEFAULT_LOGIN_REDIRECT } from "@/lib/auth/routes";
import { signInSchema, signUpSchema } from "@/lib/auth/schemas";
import { hashPassword } from "@/lib/auth/password";
import { connectToDatabase } from "@/lib/db/mongodb";
import { UserModel } from "@/models/User";

export interface AuthActionState {
  error?: string;
}

export async function signInAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const parsedValues = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    redirectTo: formData.get("redirectTo") ?? DEFAULT_LOGIN_REDIRECT,
  });

  if (!parsedValues.success) {
    return {
      error: parsedValues.error.issues[0]?.message ?? "Unable to sign in.",
    };
  }

  const { email, password, redirectTo } = parsedValues.data;

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: redirectTo || DEFAULT_LOGIN_REDIRECT,
    });

    return {};
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        error:
          error.type === "CredentialsSignin"
            ? "Invalid email or password."
            : "Unable to sign in right now.",
      };
    }

    throw error;
  }
}

export async function signUpAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const parsedValues = signUpSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    password: formData.get("password"),
    redirectTo: formData.get("redirectTo") ?? DEFAULT_LOGIN_REDIRECT,
  });

  if (!parsedValues.success) {
    return {
      error: parsedValues.error.issues[0]?.message ?? "Unable to create account.",
    };
  }

  const { name, phone, email, password, redirectTo } = parsedValues.data;

  await connectToDatabase();

  const existingUser = await UserModel.findOne({
    email: email.toLowerCase(),
  })
    .select("_id")
    .lean();

  if (existingUser) {
    return {
      error: "An account with this email already exists.",
    };
  }

  const passwordHash = await hashPassword(password);

  await UserModel.create({
    name,
    phone,
    email: email.toLowerCase(),
    passwordHash,
  });

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: redirectTo || DEFAULT_LOGIN_REDIRECT,
    });

    return {};
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        error: "Account created, but automatic sign-in failed. Please sign in manually.",
      };
    }

    throw error;
  }
}
