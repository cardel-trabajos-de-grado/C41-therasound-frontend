"use client";

import { IUser } from "@/models/users/entities";
import { DateFieldset, Input } from "@/ui/forms";
import { Action } from "@/ui/typography";
import { Controller } from "react-hook-form";
import useProfileInfo from "../_hooks/useProfileInfo";

interface PersonalInfoFormProps {
  user: IUser;
}
export function PersonalInfoForm({ user }: PersonalInfoFormProps) {
  const { control, formState, register, handleSubmit, onSubmit, reset } =
    useProfileInfo(user);

  const { isDirty, errors, isValid } = formState;

  return (
    <form className="flex flex-col gap-6" onSubmit={handleSubmit(onSubmit)}>
      <Input label="Nombre" {...register("name")} error={errors.name} />

      <Input label="Email" {...register("email")} error={errors.email} />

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
