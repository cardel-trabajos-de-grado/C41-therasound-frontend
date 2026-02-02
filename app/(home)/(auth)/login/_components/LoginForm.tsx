"use client";

import { ILoginReq } from "@/models/requests/auth/login-req.interface copy";
import { Input } from "@/ui/forms";
import FormFeedback from "@/ui/forms/FormFeedback";
import { Action } from "@/ui/typography/Action";
import { loginReqSchema } from "@/utils/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function LoginForm() {
  const [apiError, setApiError] = useState<string | null>(null);
  const { register, handleSubmit, formState } = useForm<ILoginReq>({
    resolver: zodResolver(loginReqSchema),
    mode: "onBlur",
  });

  const { errors, isValid, isSubmitting, isSubmitted } = formState;
  const router = useRouter();
  const onSubmit = async (data: ILoginReq) => {
    try {
      await axios.post("/api/auth/login", data);
      setTimeout(() => router.push("/dashboard"), 1000);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setApiError(
          error.response?.data?.message ||
            "Un error inesperado ocurrió. Inténtalo de nuevo más tarde.",
        );
      } else {
        setApiError(
          "Un error inesperado ocurrió. Inténtalo de nuevo más tarde.",
        );
      }
    }
  };

  return (
    <>
      <form className="min-w-sm space-y-4" onSubmit={handleSubmit(onSubmit)}>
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

          <Link href="/register" className="underline text-sm">
            ¿No tienes una cuenta? Regístrate
          </Link>
        </footer>
      </form>
    </>
  );
}
