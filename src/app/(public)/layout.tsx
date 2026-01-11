import NavbarPublica from "../components/public/navbar/navbar";

// src/app/(public)/layout.tsx
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#E6E6E6] flex flex-col items-center pt-8">
      <NavbarPublica/>
      <main className="w-full">{children}</main>
    </div>
  );
}