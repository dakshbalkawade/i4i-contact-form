import type { ContactInput } from "./validation";

export type FormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<keyof ContactInput, string>>;
};

export const initialFormState: FormState = {
  status: "idle",
  message: ""
};
