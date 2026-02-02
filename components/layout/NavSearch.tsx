"use client";

import { usePathname } from "next/navigation";
import SearchForm from "@/components/pokemon/SearchForm";

export default function NavSearch() {
  const pathname = usePathname();

  return (
    <div className="w-full max-w-sm flex items-center">
      {pathname !== "/" && <SearchForm />}
    </div>
  );
}
