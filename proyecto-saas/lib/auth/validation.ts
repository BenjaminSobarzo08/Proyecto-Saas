export type Credentials = {
  email: string;
  password: string;
};

export type CredentialsValidation =
  | { success: true; data: Credentials }
  | { success: false; error: string };

export function validateCredentials(
  emailValue: FormDataEntryValue | null,
  passwordValue: FormDataEntryValue | null,
): CredentialsValidation {
  if (typeof emailValue !== "string" || typeof passwordValue !== "string") {
    return { success: false, error: "Email y contraseña son obligatorios." };
  }

  const email = emailValue.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: "Ingresá un email válido." };
  }

  if (passwordValue.length < 8) {
    return {
      success: false,
      error: "La contraseña debe tener al menos 8 caracteres.",
    };
  }

  return { success: true, data: { email, password: passwordValue } };
}
