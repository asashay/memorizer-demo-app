import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { NameInput } from "./NameInput";
import { createTheme } from "@mui/material/styles";

describe("NameInput component", () => {
  const theme = createTheme();

  it("should render the text field", () => {
    const handleStart = vi.fn();
    const register = vi.fn();
    const errors = {};
    const touchedFields = {};

    render(
      <NameInput
        register={register}
        errors={errors}
        touchedFields={touchedFields}
        name="test"
        handleStart={handleStart}
        theme={theme}
      />
    );

    expect(screen.getByPlaceholderText("Doctor X")).toBeInTheDocument();
  });

  it("should display an error message when there is an error", () => {
    const handleStart = vi.fn();
    const register = vi.fn();
    const errors = {
      name: { type: "required", message: "Please enter your name" },
    };
    const touchedFields = { name: true };

    render(
      <NameInput
        register={register}
        errors={errors}
        touchedFields={touchedFields}
        name=""
        handleStart={handleStart}
        theme={theme}
      />
    );

    expect(screen.getByText("Please enter your name")).toBeInTheDocument();
  });

  it("should call handleStart when Enter is pressed and name is not empty", () => {
    const handleStart = vi.fn();
    const register = vi.fn();
    const errors = {};
    const touchedFields = {};

    render(
      <NameInput
        register={register}
        errors={errors}
        touchedFields={touchedFields}
        name="John Doe"
        handleStart={handleStart}
        theme={theme}
      />
    );

    const input = screen.getByPlaceholderText("Doctor X");
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    expect(handleStart).toHaveBeenCalledTimes(1);
  });

  it("should not call handleStart when Enter is pressed and name is empty", () => {
    const handleStart = vi.fn();
    const register = vi.fn();
    const errors = {};
    const touchedFields = {};

    render(
      <NameInput
        register={register}
        errors={errors}
        touchedFields={touchedFields}
        name="  "
        handleStart={handleStart}
        theme={theme}
      />
    );

    const input = screen.getByPlaceholderText("Doctor X");
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    expect(handleStart).not.toHaveBeenCalled();
  });
});
