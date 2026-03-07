"use client";

import { DateFieldset, Input } from "@/ui/forms";
import FormFeedback from "@/ui/forms/FormFeedback";
import { Action } from "@/ui/typography/Action";
import Link from "next/link";
import { Controller } from "react-hook-form";
import { useRegister } from "./_hooks/useRegister";

export default function RegisterForm() {
  const { formState, apiError, control, register, handleSubmit, onSubmit } =
    useRegister();

  const { errors, isValid, isSubmitting, isSubmitted } = formState;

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

        <Controller
          name="bornAt"
          control={control}
          render={({ field, fieldState }) => (
            <DateFieldset
              label="Fecha de Nacimiento"
              value={field.value}
              onChange={field.onChange}
              error={fieldState.error}
            />
          )}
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
