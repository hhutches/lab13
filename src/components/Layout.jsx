import Header from "./Header.jsx";
import ModeToggle from "./ModeToggle.jsx";
import { Outlet } from "react-router-dom";
import { useMode } from "../context/ModeContext.jsx";

export default function Layout() {
  const { mode } = useMode();

  return (
    <div className={`page ${mode === "dark" ? "page--dark" : "page--light"}`}>
      <ModeToggle />
      <Header mode={mode} />

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}