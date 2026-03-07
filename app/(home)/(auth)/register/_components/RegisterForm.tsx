"use client";

import { IRegisterReq } from "@/models/auth/requests/register-req.interface";
import { Input } from "@/ui/forms";
import FormFeedback from "@/ui/forms/FormFeedback";
import { Action } from "@/ui/typography/Action";
import { registerReqSchema } from "@/utils/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function RegisterForm() {
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);
  const { register, handleSubmit, formState } = useForm<IRegisterReq>({
    resolver: zodResolver(registerReqSchema),
    mode: "onBlur",
  });

  const { errors, isValid, isSubmitting, isSubmitted } = formState;

  const onSubmit = async (data: IRegisterReq) => {
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Error en el servidor");
      }

      setTimeout(() => router.push("/api/spotify/auth"), 1000);
    } catch (error: unknown) {
      console.error("Registration error:", error);
      const message =
        error instanceof Error ? error.message : "Error desconocido al registrarse.";
      setApiError(message);
    }
  };

  return (
    <>
      <form className="space-y-4 md:min-w-sm" onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Nombre Completo"
          type="text"
          placeholder="Juan Pérez"
          required
          fullWidth
          {...register("name")}
          error={errors.name}
        />

        <Input
          label="Email"
          type="email"
          placeholder="juan.perez@example.com"
          required
          fullWidth
          {...register("email")}
          error={errors.email}
        />

        <Input
          label="Fecha de Nacimiento"
          type="date"
          required
          fullWidth
          {...register("bornAt")}
          error={errors.bornAt}
        />

        <Input
          label="Password"
          type="password"
          placeholder="********"
          required
          fullWidth
          {...register("password")}
          error={errors.password}
        />
        <FormFeedback
          successMessage="Registro exitoso, redirigiendo al dashboard..."
          errorMessage={apiError}
          isSubmitting={isSubmitting}
          isSubmitted={isSubmitted}
        />
        <footer className="mt-8 flex flex-col items-center gap-4">
          <Action as="button" type="submit" disabled={!isValid}>
            Registrarse
          </Action>

          <Link href="/login" className="text-sm underline">
            Ya tienes una cuenta? Inicia Sesión
          </Link>
        </footer>
      </form>
    </>
  );
}
