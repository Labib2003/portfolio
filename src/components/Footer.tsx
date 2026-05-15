"use client";

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant py-md mt-xl">
      <div className="text-center text-on-surface-variant font-code-sm text-code-sm px-gutter">
        &copy; {new Date().getFullYear()} Labib Amir Salimi
      </div>
    </footer>
  );
}
