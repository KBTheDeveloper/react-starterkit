import { registerSchema, loginSchema, createUserSchema } from "../schemas.js";

describe("validation schemas", () => {
  it("registerSchema rejects short password", () => {
    const result = registerSchema.safeParse({
      name: "Jane",
      email: "jane@example.com",
      password: "short",
      captchaToken: "tok",
    });
    expect(result.success).toBe(false);
  });

  it("registerSchema accepts a valid payload", () => {
    const result = registerSchema.safeParse({
      name: "Jane",
      email: "jane@example.com",
      password: "secret123",
      captchaToken: "tok",
    });
    expect(result.success).toBe(true);
  });

  it("loginSchema rejects invalid email", () => {
    const result = loginSchema.safeParse({
      email: "not-an-email",
      password: "secret123",
    });
    expect(result.success).toBe(false);
  });

  it("createUserSchema defaults role to undefined (user)", () => {
    const result = createUserSchema.safeParse({
      name: "Jane",
      email: "jane@example.com",
      password: "secret123",
    });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.role).toBeUndefined();
  });

  it("createUserSchema rejects unknown role", () => {
    const result = createUserSchema.safeParse({
      name: "Jane",
      email: "jane@example.com",
      password: "secret123",
      role: "superuser",
    });
    expect(result.success).toBe(false);
  });
});
