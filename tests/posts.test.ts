
import { createPost } from "../src/posts";
import { getPostbyAuthor } from "../src/posts";
import { getCountbyAuthor } from "../src/posts";
import { describe, expect, it } from "vitest";

describe("posts", () => {
	it("creates a post for an author", () => {
		createPost("Alice");

		expect(getPostbyAuthor("Alice")).toContain("Hello world");
	});

	it("counts posts by author", () => {
		createPost("Bob");
		createPost("Bob");

		expect(getCountbyAuthor("Bob")).toBe(2);
	});

	it("returns null when author has no posts", () => {
		expect(getPostbyAuthor("Charlie")).toBeNull();
	});
});
