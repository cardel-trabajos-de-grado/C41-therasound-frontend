import { ContentType } from "@/models/users/entities/user-preferences";
import { LucideIcon } from "lucide-react";

export interface ContentSection {
  key: ContentType;
  icon: LucideIcon;
  label: string;
}
