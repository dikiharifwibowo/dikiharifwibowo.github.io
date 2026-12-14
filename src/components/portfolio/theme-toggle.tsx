"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "dark" | "light";

const themeStorageKey = "dikih-portfolio-theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const syncTheme = (event: Event) => {
      const nextTheme = (event as CustomEvent<Theme>).detail;

      if (nextTheme === "light" || nextTheme === "dark") {
        setTheme(nextTheme);
      }
    };

    try {
      const savedTheme = window.localStorage.getItem(themeStorageKey);
      const activeTheme = document.documentElement.dataset.theme;
      const initialTheme =
        savedTheme === "light" || savedTheme === "dark"
          ? savedTheme
          : activeTheme;

      if (initialTheme === "light" || initialTheme === "dark") {
        document.documentElement.dataset.theme = initialTheme;
        setTheme(initialTheme);
      }
    } catch {
      const activeTheme = document.documentElement.dataset.theme;
      if (activeTheme === "light" || activeTheme === "dark") {
        setTheme(activeTheme);
      }
    }

    window.addEventListener("portfolio-theme-change", syncTheme);
    return () => window.removeEventListener("portfolio-theme-change", syncTheme);
  }, []);

  function selectTheme(nextTheme: Theme) {
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.dispatchEvent(
      new CustomEvent<Theme>("portfolio-theme-change", { detail: nextTheme }),
    );

    try {
      window.localStorage.setItem(themeStorageKey, nextTheme);
    } catch {
      // The selected theme remains active for the current page view.
    }
  }

  return (
    <div className="workbench-sidebar__profile">
      <p className="workbench-nav__heading">APPEARANCE</p>
      <div aria-label="Color theme" className="theme-toggle" role="group">
        <button
          aria-pressed={theme === "light"}
          className={`theme-toggle__option${theme === "light" ? " is-active" : ""}`}
          onClick={() => selectTheme("light")}
          type="button"
        >
          <Sun aria-hidden="true" size={14} />
          <span>Light</span>
        </button>
        <button
          aria-pressed={theme === "dark"}
          className={`theme-toggle__option${theme === "dark" ? " is-active" : ""}`}
          onClick={() => selectTheme("dark")}
          type="button"
        >
          <Moon aria-hidden="true" size={14} />
          <span>Dark</span>
        </button>
      </div>
    </div>
  );
}
