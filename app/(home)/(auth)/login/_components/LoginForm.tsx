"use client";

import { Input } from "@/ui/forms";
import FormFeedback from "@/ui/forms/FormFeedback";
import { Action } from "@/ui/typography/Action";
import Link from "next/link";
import { useLogin } from "../_hooks/useLogin";

export default function LoginForm() {
  const { formState, apiError, register, handleSubmit, onSubmit } = useLogin();
  const { errors, isValid, isSubmitting, isSubmitted } = formState;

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
