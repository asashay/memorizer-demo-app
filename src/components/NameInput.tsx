import { Box, TextField } from "@mui/material";
import type { Theme } from "@mui/material";
import type { UseFormRegister, FieldErrors, FormState } from "react-hook-form";

interface NameInputProps {
  register: UseFormRegister<{ name: string }>;
  errors: FieldErrors<{ name: string }>;
  touchedFields: FormState<{ name: string }>["touchedFields"];
  name: string;
  handleStart: () => void;
  theme: Theme;
}

export const NameInput = ({
  register,
  errors,
  touchedFields,
  name,
  handleStart,
  theme,
}: NameInputProps) => {
  return (
    <Box sx={{ mb: 2, minHeight: 80, height: 80 }}>
      <TextField
        {...register("name", { required: "Please enter your name" })}
        fullWidth
        placeholder="Doctor X"
        onKeyDown={(e) => {
          if (e.key === "Enter" && name.trim()) {
            handleStart();
          }
        }}
        sx={{
          mb: 3,
          "& .MuiOutlinedInput-root": {
            color: theme.palette.text.primary,
            "& fieldset": { borderColor: theme.palette.text.disabled },
            "&:hover fieldset": {
              borderColor: theme.palette.primary.main,
            },
            "&.Mui-focused fieldset": {
              borderColor: theme.palette.secondary.main,
            },
          },
        }}
        error={!!errors.name && touchedFields.name}
        helperText={
          errors.name && touchedFields.name ? errors.name.message : ""
        }
      />
    </Box>
  );
};
