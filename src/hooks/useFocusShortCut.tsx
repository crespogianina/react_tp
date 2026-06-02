import { useEffect } from "react";

export function useFocusShortcut(
  ref: React.RefObject<HTMLInputElement | null>,
  key: string,
  ctrlKey = true,
) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isCtrlValid = ctrlKey ? event.ctrlKey : true;

      if (isCtrlValid && event.key.toLowerCase() === key.toLowerCase()) {
        event.preventDefault();
        ref.current?.focus();
        ref.current?.select();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [ref, key, ctrlKey]);
}
