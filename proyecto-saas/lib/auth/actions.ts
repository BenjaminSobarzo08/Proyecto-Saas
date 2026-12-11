"use server";

import { createClient } from "@/lib/supabase/server";
import { validateCredentials } from "@/lib/auth/validation";

export type AuthActionResult =
  | { success: true }
  | { success: false; error: string };

export type SignUpResult =
  | { success: true; confirmationRequired: boolean }
  | { success: false; error: string };

function readCredentials(formData: FormData) {
  return validateCredentials(formData.get("email"), formData.get("password"));
}

export async function signUp(formData: FormData): Promise<SignUpResult> {
  const credentials = readCredentials(formData);
  if (!credentials.success) return credentials;

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: credentials.data.email,
    password: credentials.data.password,
  });

  if (error) return { success: false, error: error.message };

  return { success: true, confirmationRequired: data.session === null };
}

export async function signIn(formData: FormData): Promise<AuthActionResult> {
  const credentials = readCredentials(formData);
  if (!credentials.success) return credentials;

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: credentials.data.email,
    password: credentials.data.password,
  });

  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function signOut(): Promise<AuthActionResult> {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();

  if (error) return { success: false, error: error.message };
  return { success: true };
}
