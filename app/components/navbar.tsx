import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  return (
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <ThemeToggle />
      </div>
  );
}