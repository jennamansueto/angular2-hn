declare module 'react-router-dom' {
  export function useParams<T extends Record<string, string | undefined>>(): T;
  export function useNavigate(): (to: number | string) => void;
}
