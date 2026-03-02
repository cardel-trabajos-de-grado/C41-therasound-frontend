import { useToast } from "@/ui/feedback";
import { PASSWORD_SCHEMA } from "@/utils/schemas/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import z from "zod";

const schema = z
  .object({
    oldPassword: PASSWORD_SCHEMA,
    newPassword: PASSWORD_SCHEMA,
    confirmNewPassword: PASSWORD_SCHEMA,
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmNewPassword"],
  });

type ChangePasswordFormData = z.infer<typeof schema>;

export default function useChangePassword() {
  const router = useRouter();
  const toast = useToast();
  const { register, formState, handleSubmit, reset } = useForm<ChangePasswordFormData>({
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
    mode: "onChange",
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: ChangePasswordFormData) => {
    try {
      const response = await fetch("/api/user/change-password", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          oldPassword: data.oldPassword,
          newPassword: data.newPassword,
        }),
      });

      if (!response.ok) {
        throw new Error("Error al cambiar la contraseña: " + response.statusText);
      }

      toast.success("Contraseña actualizada correctamente");
      reset(data);
      router.refresh();
    } catch (error) {
      console.error("Error al cambiar la contraseña:", error);
      toast.error(
        "Error al cambiar la contraseña: " +
          (error instanceof Error ? error.message : "Error desconocido")
      );
    }
  };

  return { formState, register, onSubmit, handleSubmit, reset };
}
