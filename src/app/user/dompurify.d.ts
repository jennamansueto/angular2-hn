// Minimal type declarations for dompurify
// needed because the library's .d.ts files use syntax
// not supported by TypeScript 3.7
declare module 'dompurify' {
    interface DOMPurifyI {
        sanitize(source: string | Node): string;
    }
    const DOMPurify: DOMPurifyI;
    export default DOMPurify;
}
