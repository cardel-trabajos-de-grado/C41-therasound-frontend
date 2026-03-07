import { CalendarIcon } from "lucide-react";
import { FieldError } from "react-hook-form";
import { Input } from "./Input";
import { Select } from "./Select";

type DateValue = {
  day?: number;
  month?: number;
  year?: number;
};

interface DateFieldsetProps {
  label?: string;
  value?: DateValue;
  onChange: (value: DateValue | undefined) => void;
  error?: FieldError;
}

export function DateFieldset({ value, onChange, error, label }: DateFieldsetProps) {
  const selectedYear = value?.year ?? new Date().getFullYear();
  const selectedMonth = value?.month ?? 1;
  const monthLastDay = new Date(selectedYear, selectedMonth, 0).getDate();

  const emit = (next: DateValue) => {
    if (next.day == null && next.month == null && next.year == null) {
      onChange(undefined);
      return;
    }
    onChange(next);
  };

  const handleChange = (key: keyof DateValue, val: string) => {
    const next = { ...(value ?? {}) };

    if (val === "") {
      next[key] = undefined;
      emit(next);
      return;
    }

    const numValue = parseInt(val, 10);
    if (!isNaN(numValue)) {
      next[key] = numValue;

      // Keep day valid when month/year changes
      const y = next.year ?? selectedYear;
      const m = next.month ?? selectedMonth;
      const lastDay = new Date(y, m, 0).getDate();
      if (next.day != null && next.day > lastDay) {
        next.day = lastDay;
      }

      emit(next);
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
        value={value?.day ?? ""}
        onChange={(e) => handleChange("day", e.target.value)}
        fullWidth
      >
        <option value="">Seleccione un día</option>
        {[...Array(monthLastDay)].map((_, i) => (
          <option key={i} value={i + 1}>
            {i + 1}
          </option>
        ))}
      </Select>

      <Select
        label="Mes"
        value={value?.month ?? ""}
        onChange={(e) => handleChange("month", e.target.value)}
        fullWidth
      >
        <option value="">Seleccione un mes</option>
        {[...Array(12)].map((_, i) => (
          <option key={i} value={i + 1}>
            {new Date(0, i)
              .toLocaleString("es-CO", { month: "long" })
              .charAt(0)
              .toUpperCase() +
              new Date(0, i).toLocaleString("es-CO", { month: "long" }).slice(1)}
          </option>
        ))}
      </Select>

      <Input
        label="Año"
        type="number"
        value={value?.year ?? ""}
        placeholder="2000"
        onChange={(e) => handleChange("year", e.target.value)}
        fullWidth
      />

      {error && <p className="mt-1 w-full text-sm text-destructive">{error.message}</p>}
    </fieldset>
  );
}
