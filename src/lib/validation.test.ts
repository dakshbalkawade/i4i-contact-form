import { describe, expect, it } from "vitest";
import { contactSchema } from "./validation";

describe("contactSchema", () => {
  it("accepts a valid contact submission", () => {
    const result = contactSchema.safeParse({
      name: "Aarav Sharma",
      email: "aarav@example.com",
      message: "I would like to know more about your services."
    });

    expect(result.success).toBe(true);
  });

  it("trims whitespace from name and message", () => {
    const result = contactSchema.safeParse({
      name: "  Aarav Sharma  ",
      email: "aarav@example.com",
      message: "  This is a valid message.  "
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Aarav Sharma");
      expect(result.data.message).toBe("This is a valid message.");
    }
  });

  it("rejects a name shorter than two characters", () => {
    const result = contactSchema.safeParse({
      name: "A",
      email: "aarav@example.com",
      message: "This is a valid message."
    });

    expect(result.success).toBe(false);
  });

  it("rejects an invalid email address", () => {
    const result = contactSchema.safeParse({
      name: "Aarav Sharma",
      email: "not-an-email",
      message: "This is a valid message."
    });

    expect(result.success).toBe(false);
  });

  it("rejects a message shorter than ten characters", () => {
    const result = contactSchema.safeParse({
      name: "Aarav Sharma",
      email: "aarav@example.com",
      message: "Too short"
    });

    expect(result.success).toBe(false);
  });

  it("rejects values that exceed the allowed limits", () => {
    const result = contactSchema.safeParse({
      name: "A".repeat(81),
      email: "a".repeat(250) + "@example.com",
      message: "M".repeat(2001)
    });

    expect(result.success).toBe(false);
  });


  it("rejects whitespace-only name and message", () => {
    const result = contactSchema.safeParse({
      name: "   ",
      email: "test@example.com",
      message: "          "
    });

    expect(result.success).toBe(false);
  });

  it("rejects non-string field values", () => {
    const result = contactSchema.safeParse({
      name: 123,
      email: null,
      message: { text: "not a string" }
    });

    expect(result.success).toBe(false);
  });
});
