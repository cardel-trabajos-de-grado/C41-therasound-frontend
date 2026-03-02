import { CalendarIcon } from "lucide-react";
import { FieldError } from "react-hook-form";
import { Input } from "./Input";
import { Select } from "./Select";

type DateValue = {
  day: number;
  month: number;
  year: number;
};

interface DateFieldsetProps {
  label?: string;
  value: DateValue;
  onChange: (value: DateValue) => void;
  error?: FieldError;
}

export function DateFieldset({ value, onChange, error, label }: DateFieldsetProps) {
  const monthLastDay = new Date(value.year, value.month - 1, 0).getDate();

  const handleChange = (key: keyof DateValue, val: string) => {
    const numValue = parseInt(val, 10);
    if (!isNaN(numValue)) {
      onChange({ ...value, [key]: numValue });
    }
  };

  return (
    <fieldset className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {label && (
        <legend className="mb-2 flex items-center gap-2 text-lg font-bold text-foreground">
          <CalendarIcon />
          {label}
        </legend>
      )}
      <Select
        label="Día"
        value={value.day}
        onChange={(e) => handleChange("day", e.target.value)}
        fullWidth
      >
        {[...Array(monthLastDay)].map((_, i) => (
          <option key={i} value={i + 1}>
            {i + 1}
          </option>
        ))}
      </Select>

      <Select
        label="Mes"
        value={value.month}
        onChange={(e) => handleChange("month", e.target.value)}
        fullWidth
      >
        {[...Array(12)].map((_, i) => (
          <option key={i} value={i + 1}>
            {new Date(0, i).toLocaleString("default", { month: "long" })}
          </option>
        ))}
      </Select>

      <Input
        label="Año"
        type="number"
        value={value.year}
        onChange={(e) => handleChange("year", e.target.value)}
        fullWidth
      />

      {error && <p className="mt-1 w-full text-sm text-destructive">{error.message}</p>}
    </fieldset>
  );
}
