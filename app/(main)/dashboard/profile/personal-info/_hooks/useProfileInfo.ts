import { IUser } from "@/models/users/entities";
import { useToast } from "@/ui/feedback";
import {
  USER_BORN_AT_SCHEMA,
  USER_EMAIL_SCHEMA,
  USER_NAME_SCHEMA,
} from "@/utils/schemas/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import z from "zod";

const schema = z.object({
  name: USER_NAME_SCHEMA,
  email: USER_EMAIL_SCHEMA,
  bornAt: USER_BORN_AT_SCHEMA,
});

type ProfileInfoFormData = z.infer<typeof schema>;

export default function useProfileInfo(user: IUser) {
  const router = useRouter();
  const toast = useToast();
  const { control, register, formState, handleSubmit, reset } =
    useForm<ProfileInfoFormData>({
      defaultValues: {
        name: user.name,
        email: user.email,
        bornAt: {
          day: new Date(user.bornAt).getDate(),
          month: new Date(user.bornAt).getMonth() + 1,
          year: new Date(user.bornAt).getFullYear(),
        },
      },
      mode: "onChange",
      resolver: zodResolver(schema),
    });

  const onSubmit = async (data: ProfileInfoFormData) => {
    try {
      const response = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          bornAt: new Date(
            data.bornAt.year,
            data.bornAt.month - 1,
            data.bornAt.day
          ).toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Error al actualizar el perfil: " + response.statusText);
      }

      toast.success("Perfil actualizado correctamente");
      reset(data);
      router.refresh();
    } catch (error) {
      console.error("Error al actualizar el perfil:", error);
      toast.error(
        "Error al actualizar el perfil: " +
          (error instanceof Error ? error.message : "Error desconocido")
      );
    }
  };

  return { user, control, register, formState, onSubmit, handleSubmit, reset };
}
