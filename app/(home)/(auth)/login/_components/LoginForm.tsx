"use client";

import { ILoginReq } from "@/models/auth/requests/login-req.interface";
import { Input } from "@/ui/forms";
import FormFeedback from "@/ui/forms/FormFeedback";
import { Action } from "@/ui/typography/Action";
import { loginReqSchema } from "@/utils/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function LoginForm() {
  const router = useRouter();

  const [apiError, setApiError] = useState<string | null>(null);
  const { register, handleSubmit, formState } = useForm<ILoginReq>({
    resolver: zodResolver(loginReqSchema),
    mode: "onBlur",
  });

  const { errors, isValid, isSubmitting, isSubmitted } = formState;

  const onSubmit = async (data: ILoginReq) => {
    try {
      const response = await fetch("/api/auth/login", {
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
      console.error("Login error:", error);
      const message =
        error instanceof Error ? error.message : "Error desconocido al iniciar sesión.";
      setApiError(message);
    }
  };

  return (
    <>
      <form className="space-y-4 md:min-w-sm" onSubmit={handleSubmit(onSubmit)}>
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
          label="Password"
          type="password"
          placeholder="********"
          required
          fullWidth
          {...register("password")}
          error={errors.password}
        />

        <FormFeedback
          successMessage="Inicio de sesión exitoso, redirigiendo al dashboard..."
          errorMessage={apiError}
          isSubmitting={isSubmitting}
          isSubmitted={isSubmitted}
        />
        <footer className="mt-8 flex flex-col items-center gap-4">
          <Action as="button" type="submit" disabled={!isValid}>
            Iniciar Sesión
          </Action>

          <Link href="/register" className="text-sm underline">
            ¿No tienes una cuenta? Regístrate
          </Link>
        </footer>
      </form>
    </>
  );
}
