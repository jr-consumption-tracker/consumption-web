import { describe, expect, it } from "vitest";

import { passwordResetSchema } from "@repo/schemas";

const getMessages = (values: {
  password: string;
  confirmPassword: string;
}): string[] => {
  const result = passwordResetSchema.safeParse(values);

  return result.success ? [] : result.error.issues.map((issue) => issue.message);
};

describe("passwordResetSchema", () => {
  it.each([
    ["validPassword", "Test1234pass", "Test1234pass", null],
    ["passwordWithoutUppercase", "test1234pass", "test1234pass", "password.uppercase"],
    ["passwordTooShort", "Te1st", "Te1st", "password.tooShort"],
    ["passwordMismatch", "Test1234pass", "Different1pass", "password.mismatch"],
  ])(
    "testPasswordResetSchemaRejectsInvalidValuesWithMessageKey %s",
    (_name, password, confirmPassword, expectedMessage) => {
      const messages = getMessages({ password, confirmPassword });

      expect(messages).toEqual(
        expectedMessage ? expect.arrayContaining([expectedMessage]) : [],
      );
    },
  );
});
