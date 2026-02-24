// Minimal type declarations for react-router-dom v6 hooks
// needed because the library's .d.ts files use `import type` syntax
// which is not supported by TypeScript 3.7
declare module 'react-router-dom' {
    export function useParams<T extends Record<string, string | undefined> = Record<string, string | undefined>>(): T;
    export function useNavigate(): (to: number | string) => void;
}
