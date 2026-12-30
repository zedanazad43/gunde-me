// Minimal type declarations for the Node built-ins used by tests/language.test.ts.
// Keeps the project free of a full @types/node dependency.

declare module 'fs' {
  export function readFileSync(path: string, encoding: string): string;
  export function readdirSync(path: string): string[];
  export function statSync(path: string): { isDirectory(): boolean };
}

declare module 'path' {
  export function join(...parts: string[]): string;
}

declare const process: {
  cwd(): string;
  exitCode?: number;
};
