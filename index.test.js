import { describe, expect, it } from "vitest";
import { sayhello } from "./src/index.js";

describe("tests for sayhello function with different values", ()=>{
    it("should return 'Hello BOB' when called with 'bob' as an argument", ()=>{
        const r = sayhello("bob")
        expect(r).toBe("Hello BOB")
    });


});