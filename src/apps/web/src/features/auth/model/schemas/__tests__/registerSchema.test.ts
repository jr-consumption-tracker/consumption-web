import { describe, expect, it } from "vitest";

import { registerSchema } from "../registerSchema";

const buildValues = (
  overrides: Partial<{
    email: string;
    password: string;
    confirmPassword: string;
    termsAgreement: boolean;
  }> = {},
) => {
  const password = overrides.password ?? "Test1234pass";

  return {
    email: "jan@example.com",
    password,
    confirmPassword: password,
    termsAgreement: true,
    ...overrides,
  };
};

const getMessages = (values: ReturnType<typeof buildValues>): string[] => {
  const result = registerSchema.safeParse(values);

  return result.success ? [] : result.error.issues.map((issue) => issue.message);
};

describe("registerSchema", () => {
  it("testRegisterSchemaAcceptsValidValues", () => {
    expect(registerSchema.safeParse(buildValues()).success).toBe(true);
  });

  it.each([
    ["emptyEmail", { email: "" }, "required"],
    ["invalidEmail", { email: "not-an-email" }, "email.invalid"],
    ["tooLongEmail", { email: `${"a".repeat(45)}@x.com` }, "email.tooLong"],
    ["passwordWithoutLowercase", { password: "TEST1234PASS" }, "password.lowercase"],
    ["passwordWithoutUppercase", { password: "test1234pass" }, "password.uppercase"],
    ["passwordWithoutNumber", { password: "Testtestpass" }, "password.number"],
    ["passwordTooShort", { password: "Te1st" }, "password.tooShort"],
    ["passwordTooLong", { password: `Test1234${"x".repeat(17)}` }, "password.tooLong"],
    ["passwordMismatch", { confirmPassword: "Different1pass" }, "password.mismatch"],
    ["termsNotAccepted", { termsAgreement: false }, "termsAgreement.required"],
  ])(
    "testRegisterSchemaRejectsInvalidValuesWithMessageKey %s",
    (_name, overrides, expectedMessage) => {
      expect(getMessages(buildValues(overrides))).toContain(expectedMessage);
    },
  );
});
