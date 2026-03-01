import z from "zod";

export const USER_EMAIL_SCHEMA = z.email("Dirección de correo no válida");
