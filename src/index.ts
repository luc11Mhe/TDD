export function sayHello(name: unknown): string {
    return `Hello ${String(name).toUpperCase()}`;
}
