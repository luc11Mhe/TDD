import { describe, expect, it } from "vitest";
import { createUser } from "../src/users";

describe("user functions", () => {
  it("should return a user with the right shape", () => {
    const newUser = createUser({
      avatar: "image.jpeg",
      email: "alice@example.com",
      name: "Alice",
    });

    expect(newUser).toMatchObject({
      avatar: "image.jpeg",
      email: "alice@example.com",
      name: "Alice",
    });
  }); 

  it("should throw an error if email is invalid", () => {
    expect(() =>
      createUser({
        avatar: "image.jpeg",
        email: "wrong-email",
        name: "Alice",
      }),
    ).toThrow("it's not an email dawg");
  });
});
