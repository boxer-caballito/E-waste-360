import { useEffect, useRef, useState } from "react";
import { statuses } from "./data";

export type Page = "inicio" | "inventario" | "impacto" | "equipo";
export const pages: Page[] = ["inicio", "inventario", "impacto", "equipo"];
export function getPage(): Page {
  const section = window.location.hash.slice(1).split("?")[0];
  return pages.includes(section as Page) ? (section as Page) : "inicio";
}
export function getInventoryStatus() {
  const query = window.location.hash.split("?")[1] || "";
  const status = new URLSearchParams(query).get("estado");
  return statuses.find((s) => s === status) || "Todos";
}
export type SplashState = { page: Page; serial: number; leaving: boolean };

// Commit the destination beneath the opaque splash; only the latest navigation wins.
export function useSectionNavigation(reduceMotion: boolean) {
  const [page, setPage] = useState<Page>(getPage);
  const [splash, setSplash] = useState<SplashState | null>(null);
  const shown = useRef(page);
  const serial = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => {
    const cancel = () => {
      timer.current.forEach(clearTimeout);
      timer.current = [];
    };
    const commit = (target: Page) => {
      shown.current = target;
      setPage(target);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    const change = () => {
      const target = getPage();
      cancel();
      const id = ++serial.current;
      if (target === shown.current || reduceMotion) {
        commit(target);
        setSplash(null);
        return;
      }
      setSplash({ page: target, serial: id, leaving: false });
      timer.current.push(
        setTimeout(() => {
          commit(target);
          // Allow React to mount the destination before removing the cover.
          timer.current.push(
            setTimeout(() => {
              setSplash({ page: target, serial: id, leaving: true });
            }, 70),
          );
        }, 720),
      );
      timer.current.push(setTimeout(() => setSplash(null), 1110));
    };
    // Changing motion preferences mid-transition cannot leave the cover stuck.
    if (getPage() !== shown.current || reduceMotion) change();
    window.addEventListener("hashchange", change);
    return () => {
      cancel();
      window.removeEventListener("hashchange", change);
    };
  }, [reduceMotion]);
  useEffect(() => {
    if (!splash) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [!!splash]);
  return { page, splash };
}
