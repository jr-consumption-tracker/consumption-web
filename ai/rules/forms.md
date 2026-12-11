# Forms (TanStack Form + Zod + HeroUI)

Reference implementation: `features/auth` (`useRegisterForm.ts`, `RegisterForm.tsx`, `registerSchema.ts`).

## Structure

- `model/hooks/use<Name>Form.ts`: form state, validation, submit, loading and server-error mapping.
- `ui/<Name>Form/ui/<Name>Form.tsx`: renders fields only; no submit logic.
- Zod schema next to the feature in `model/schemas/` (`<name>Schema.ts`); move it to `@repo/schemas` only when
  shared across 2+ places (Rule of 3).

## Rules

- Validate with a Zod schema via `validators: { onSubmit: schema }`; per-field `validators.onChange` may use
  `schema.shape.<field>`.
- Zod messages are i18n keys (`"required"`, `"email.invalid"`), not literal text; translate in the UI with the
  `validation` namespace (`react-i18next`). Never hardcode user-visible strings.
- Default values: empty strings, `false` for checkboxes, nothing else.
- Show an error only after the field is touched: `field.state.meta.isTouched && field.state.meta.errors.length > 0`.
  Always optional-chain `errors[0]`.
- Server validation errors are mapped to field errors in the hook (`fieldErrors`) and cleared on change.
- Submit handler in JSX: `e.preventDefault(); e.stopPropagation(); form.handleSubmit();`.
- Use HeroUI `TextField` / `Label` / `Input` / `FieldError` and the shared `@repo/components` form pieces
  (`SubmitButton`, `PasswordInput`, `Checkbox`, `FormHeading`, `Alert`). Do not invent new form patterns.
