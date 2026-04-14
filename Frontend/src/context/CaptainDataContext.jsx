import { createContext } from "react";

export const CaptainDataContext = createContext({
    captain: null,
    setCaptain: () => {},
    isLoading: false,
    setLoading: () => {},
    error: null,
    setError: () => {},
    updateCaptain: () => {}
});
