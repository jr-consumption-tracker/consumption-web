import { act, renderHook } from "@testing-library/react";
import { AxiosError } from "axios";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useLoginForm } from "../useLoginForm";

import type { InternalAxiosRequestConfig } from "axios";

const { mockNavigate, mockLogin } = vi.hoisted(() => ({
  mockNavigate: vi.fn(),
  mockLogin: vi.fn(),
}));

vi.mock("@tanstack/react-router", () => ({
  useNavigate: () => mockNavigate,
}));

vi.mock("@repo/hooks", () => ({
  useToggle: () => [false, vi.fn()],
}));

vi.mock("../useLogin", () => ({
  useLogin: () => ({
    login: mockLogin,
    reset: vi.fn(),
    isPending: false,
    isError: false,
    error: null,
  }),
}));

const credentials = {
  email: "jan@example.com",
  password: "Test1234pass",
  persistLogin: false,
};

const buildApiError = (data: unknown) =>
  new AxiosError("failed", "ERR_BAD_REQUEST", undefined, null, {
    data,
    status: 400,
    statusText: "",
    headers: {},
    config: {} as InternalAxiosRequestConfig,
  });

describe("useLoginForm handleSubmit", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("testHandleSubmitMapsValidationErrorsToFields", async () => {
    mockLogin.mockRejectedValue(
      buildApiError({
        validationError: [{ email: ["email.invalid"], password: ["required"] }],
      }),
    );
    const { result } = renderHook(() => useLoginForm());

    await act(async () => {
      await result.current.handleSubmit(credentials);
    });

    expect(result.current.fieldErrors).toEqual({
      email: "email.invalid",
      password: "required",
    });
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it("testHandleSubmitRedirectsWhenEmailNotVerified", async () => {
    mockLogin.mockRejectedValue(buildApiError({ action: ["emailNotVerified"] }));
    const { result } = renderHook(() => useLoginForm());

    await act(async () => {
      await result.current.handleSubmit(credentials);
    });

    expect(mockNavigate).toHaveBeenCalledWith({
      to: "/overeni-emailu-zadost",
      replace: true,
    });
  });
});
