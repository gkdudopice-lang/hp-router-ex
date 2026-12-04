import { createContext, useContext, useState, useEffect } from "react";

// 테마 상태를 공유하기 위한 Context
const ThemeContext = createContext(null);

const STORAGE_KEY = "theme";

// 처음 실행할 때 저장된 테마 확인
export const getInitialTheme = () => {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved === "light" || saved === "dark") {
    return saved;
  }

  // 저장된 테마가 없다면 기기의 테마 설정 확인
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

// 전체 컴포넌트에 테마 제공
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(getInitialTheme);

  // 테마가 변경되면 HTML과 로컬 스토리지에 반영
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  // 라이트 ↔ 다크 모드 전환
  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 다른 컴포넌트에서 테마 사용
export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme은 ThemeProvider 안에서만 사용할 수 있습니다.");
  }

  return context;
};
