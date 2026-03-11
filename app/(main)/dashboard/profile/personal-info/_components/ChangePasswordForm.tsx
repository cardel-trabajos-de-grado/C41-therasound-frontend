"use client";

import { Input } from "@/ui/forms";
import { Action } from "@/ui/typography";
import useChangePassword from "../_hooks/useChangePassword";

export function ChangePasswordForm() {
  const { formState, register, handleSubmit, onSubmit, reset } = useChangePassword();

  const { isDirty, errors, isValid } = formState;

  return (
    <form className="flex flex-col gap-6" onSubmit={handleSubmit(onSubmit)}>
      <Input
        type="password"
        label="Contraseña Actual"
        placeholder="**********"
        {...register("oldPassword")}
        error={errors.oldPassword}
      />

      <Input
        type="password"
        label="Nueva Contraseña"
        placeholder="**********"
        {...register("newPassword")}
        error={errors.newPassword}
      />

      <Input
        type="password"
        label="Confirmar Contraseña"
        placeholder="**********"
        {...register("confirmNewPassword")}
        error={errors.confirmNewPassword}
      />

      {errors.root && <p className="text-sm text-destructive">{errors.root.message}</p>}

      {isDirty && (
        <div className="flex justify-end gap-4">
          <Action as="button" type="submit" disabled={!isValid} variant="primary">
            Guardar
          </Action>
          <Action
            as="button"
            type="reset"
            disabled={!isDirty}
            variant="secondary"
            onClick={() => reset()}
          >
            Cancelar
          </Action>
        </div>
      )}
    </form>
  );
}
