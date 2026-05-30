import {createContext, type ReactNode, useCallback, useEffect, useMemo, useState} from "react";
type Theme = ThemeContextType["theme"] //Tekrar tekrar uzun yazmamak için

interface ThemeContextType { //theme nın ne olabileceğini söyüyoruz ve toggleTheme oluşturuyoruz ileride temayı değiştirmek için
    theme: "light" | "dark";
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);//createContext oluşturuyoruz prop dribble yapmamak için "light" "dark" yada undefined olabilir diyoruz default değer undefined atıyoruz
export default ThemeContext

interface ThemeProviderProps {
    children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
    const [theme, setTheme] = useState<Theme>(() => { //Theme yı değiştiren useState
        const savedTheme = localStorage.getItem("theme") as Theme; //Local storage de theme varsa kaydet
        if (savedTheme) return savedTheme; //eğer tema geldiyse dön onu

        const systemPreferDark = globalThis.matchMedia("(prefers-color-scheme: dark)").matches; //Eğer localStorage de bilgi yoksa sistem ayarlarındaki temaya bak
        return systemPreferDark ? "dark" : "light"; //systempreferdark true ise yukarıda dark mı diye bakıyorduk true ise dark dön değilse light dön
    });

    useEffect(() => {
        const root = globalThis.document.documentElement; //projenin en üst seviyesine eleman ekliyoruz
        if (theme === "dark") { // eğer dark ise dark classını ekle değilse dark classını sil aynı şekilde local storage e kaydet
            root.classList.add("dark");
        } else {
            root.classList.remove("dark");
        }
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = useCallback(() => { //burada ise themeContext yani asıl işe yarıyacak yeri değişiyoruz yazısını önceki tema light ise dark dark ise light
        setTheme((prevTheme: Theme) => (prevTheme === "light" ? "dark" : "light"))
    },[]);

    const contextValue = useMemo(() => ({
        theme,
        toggleTheme
    }), [theme, toggleTheme]);

    return (
        <ThemeContext.Provider value={contextValue}>  {/* Themecontext in içindeki her şey çocuğu value ise theme ile toggleTheme */}
            {children}
        </ThemeContext.Provider>
    );
};