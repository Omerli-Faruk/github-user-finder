//Custom Hook: Contexti daha kolay çağırmak için
import {useContext} from "react";
import ThemeContext from "../context/ThemeContext";

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme hook, Should be use in ThemeProvider");
    }
    return context;
};