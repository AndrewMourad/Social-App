import React from "react";

export default function Footer() {
  return (
    <footer className="border-t-2 border-surface mt-12">
      <div className="border-t border-surface/20 py-4 text-center font-mono text-xs text-surface/70">
        © {new Date().getFullYear()} Social App — Built by Andrew Mourad
      </div>
    </footer>
  );
}
