import { users } from "@/src/data/users";

const STATIC_TOKEN = "STATIC_TOKEN_123456";

export const loginService = async (email: string, password: string) => {
  const user = users.find((u) => u.email === email);

  if (!user) {
    throw new Error("User not found");
  }

  // sementara kita bypass bcrypt
  if (password !== "123456") {
    throw new Error("Invalid password");
  }

  return {
    user,
    token: STATIC_TOKEN,
  };
};

export const registerService = async (
  name: string,
  email: string,
  password: string
) => {
  const existingUser = users.find((u) => u.email === email);

  if (existingUser) {
    throw new Error("Email already registered");
  }

  const newUser = {
    id: crypto.randomUUID(),
    name,
    email,
    passwordHash: "static_hash",
    profileImage: "",
    role: "USER",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  users.push(newUser);

  return {
    user: newUser,
    token: STATIC_TOKEN,
  };
};