import z from "zod";

export const USER_BORN_AT_SCHEMA = z.object({
  day: z
    .number("El día debe ser un número")
    .int("El día debe ser un número entero")
    .min(1, "El día debe ser al menos 1")
    .max(31, "El día no puede ser mayor a 31"),
  month: z
    .number("El mes debe ser un número")
    .int("El mes debe ser un número entero")
    .min(1, "El mes debe ser al menos 1")
    .max(12, "El mes no puede ser mayor a 12"),
  year: z
    .number("El año debe ser un número")
    .int("El año debe ser un número entero")
    .min(1900, "El año debe ser al menos 1900")
    .max(
      new Date().getFullYear(),
      `El año no puede ser mayor a ${new Date().getFullYear()}`
    ),
});
