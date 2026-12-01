import { describe, expect, it } from "vitest";

describe("user functions", () => {
  it("should return a user with the right shape", () => {
    const newUser = {
      avatar: "image.jpeg",
      email: "user@example.com",
      name: "userone",
    };

    expect(newUser).toMatchObject({
      avatar: "image.jpeg",
      email: "alice@example.com",
      name: "Alice"
    });
  });
});