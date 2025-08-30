import React from "react";
import Link from "next/link";

/**
 * Site footer
 */
export const Footer = () => {
  return (
    <footer className="min-h-0 py-5 px-4 md:px-6 border-t border-[#252442]">
      <div className="w-full">
        <ul className="menu menu-horizontal w-full">
          <div className="flex justify-center items-center gap-2 text-sm w-full">
            <div className="text-center">
              <p className="text-gray-500">© 2025 Chama Chain - Empowering Chama Groups</p>
            </div>
            <span>·</span>
            <div className="text-center">
              <Link href="/terms" className="link">
                Terms
              </Link>
            </div>
            <span>·</span>
            <div className="text-center">
              <Link href="/privacy" className="link">
                Privacy
              </Link>
            </div>
          </div>
        </ul>
      </div>
    </footer>
  );
};
