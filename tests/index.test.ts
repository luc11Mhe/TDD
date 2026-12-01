import { describe, expect, it } from "vitest";
import { sayHello as sayhello } from "../src/index";
import { ERROR_MESSAGES } from "../src/assets/error-messages";

describe("tests for sayhello function with different values", ()=>{
    it("should return 'Hello BOB' when called with 'bob' as an argument", ()=>{
        const r = sayhello("bob")
        expect(r).toBe("Hello BOB")
    });
    it.each([
        [12, "a number"],
        [true, "boolean"],
        [null, "null was passed"],
    ])("throws an error when is passed", (input: unknown, _description: string) => {
        expect(() => sayhello(input as string)).toThrow(ERROR_MESSAGES.stringError);
    });


});