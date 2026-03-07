import { PASSWORD_SCHEMA, USER_EMAIL_SCHEMA } from "@/utils/schemas/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

const schema = z.object({
  email: USER_EMAIL_SCHEMA,
  password: PASSWORD_SCHEMA,
});

type FormData = z.infer<typeof schema>;

export function useLogin() {
  const router = useRouter();

  const [apiError, setApiError] = useState<string | null>(null);
  const { register, handleSubmit, formState } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const onSubmit = async (data: FormData) => {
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

  return {
    formState,
    apiError,
    register,
    handleSubmit,
    onSubmit,
  };
}
