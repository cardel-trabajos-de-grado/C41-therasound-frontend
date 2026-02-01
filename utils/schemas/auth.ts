import z from "zod";

export const securePasswordSchema = z
  .string()
  .min(8, "La contraseña debe tener al menos 8 caracteres")
  .refine(
    (val) => /[A-Z]/.test(val),
    "La contraseña debe contener al menos una letra mayúscula",
  )
  .refine(
    (val) => /[a-z]/.test(val),
    "La contraseña debe contener al menos una letra minúscula",
  )
  .refine(
    (val) => /[0-9]/.test(val),
    "La contraseña debe contener al menos un número",
  )
  .refine(
    (val) => /[!@#$%^&*(),.?":{}|<>]/.test(val),
    "La contraseña debe contener al menos un carácter especial",
  );

export const registerReqSchema = z.object({
  email: z.email("Dirección de correo no válida"),
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  password: securePasswordSchema,
  bornAt: z.string().refine(
    (date) => {
      const now = new Date();
      const bornDate = new Date(date);
      const age = now.getFullYear() - bornDate.getFullYear();
      const monthDiff = now.getMonth() - bornDate.getMonth();
      if (
        monthDiff < 0 ||
        (monthDiff === 0 && now.getDate() < bornDate.getDate())
      ) {
        return age - 1 >= 13;
      }
      return age >= 13;
    },
    { message: "Debes tener al menos 13 años para registrarte" },
  ),
});

export const loginReqSchema = z.object({
  email: z.email("Dirección de correo no válida"),
  password: securePasswordSchema,
});
