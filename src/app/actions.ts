"use server";

import { revalidatePath } from "next/cache";
import type { FormState } from "@/lib/form-state";
import { getSupabaseServerClient } from "@/lib/supabase";
import { contactSchema, type ContactInput } from "@/lib/validation";

function getFieldErrors(
  issues: Array<{ path: PropertyKey[]; message: string }>
): FormState["fieldErrors"] {
  const fields: Array<keyof ContactInput> = ["name", "email", "message"];
  const result: Partial<Record<keyof ContactInput, string>> = {};

  for (const field of fields) {
    const issue = issues.find((item) => item.path[0] === field);
    if (issue) result[field] = issue.message;
  }

  return result;
}

export async function submitContact(
  _previousState: FormState,
  formData: FormData
): Promise<FormState> {
  const rawInput = {
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message")
  };

  const parsed = contactSchema.safeParse(rawInput);

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please correct the highlighted fields.",
      fieldErrors: getFieldErrors(parsed.error.issues)
    };
  }

  try {
    const supabase = getSupabaseServerClient();
    const { error } = await supabase
      .from("contact_messages")
      .insert(parsed.data);

    if (error) {
      // Do not log submitted names, email addresses, or message contents.
      console.error("Supabase insert failed:", error.message);
      return {
        status: "error",
        message: "Your message could not be saved. Please try again."
      };
    }

    revalidatePath("/");

    return {
      status: "success",
      message: "Your message was saved successfully."
    };
  } catch (error) {
    console.error(
      "Contact submission failed:",
      error instanceof Error ? error.message : "Unknown server error"
    );

    return {
      status: "error",
      message: "The service is not configured yet. Please try again later."
    };
  }
}
