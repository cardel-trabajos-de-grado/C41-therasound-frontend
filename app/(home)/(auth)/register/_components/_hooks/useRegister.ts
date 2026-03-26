import z from "@/node_modules/zod/v4/classic/external.cjs";
import {
  PASSWORD_SCHEMA,
  USER_BORN_AT_SCHEMA,
  USER_EMAIL_SCHEMA,
  USER_NAME_SCHEMA,
} from "@/utils/schemas/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

const schema = z.object({
  name: USER_NAME_SCHEMA,
  email: USER_EMAIL_SCHEMA,
  bornAt: USER_BORN_AT_SCHEMA,
  password: PASSWORD_SCHEMA,
});

type FormData = z.infer<typeof schema>;

export function useRegister() {
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);

  const { register, handleSubmit, formState, control } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const onSubmit = async (data: FormData) => {
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          bornAt: new Date(
            data.bornAt.day,
            data.bornAt.month - 1,
            data.bornAt.year
          ).toISOString(),
        }),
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

  return {
    formState,
    apiError,
    control,
    register,
    handleSubmit,
    onSubmit,
  };
}
