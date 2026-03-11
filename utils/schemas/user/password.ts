import z from "zod";

export const PASSWORD_SCHEMA = z
  .string()
  .min(8, "La contraseña debe tener al menos 8 caracteres")
  .refine(
    (val) => /[A-Z]/.test(val),
    "La contraseña debe contener al menos una letra mayúscula"
  )
  .refine(
    (val) => /[a-z]/.test(val),
    "La contraseña debe contener al menos una letra minúscula"
  )
  .refine((val) => /[0-9]/.test(val), "La contraseña debe contener al menos un número")
  .refine(
    (val) => /[!@#$%^&*(),.?":{}|<>]/.test(val),
    "La contraseña debe contener al menos un carácter especial"
  );
