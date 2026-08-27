import { ShipyardLogo } from "@/components/brand/shipyard-logo";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <div className="mb-8">
        <ShipyardLogo size="lg" />
      </div>
      {children}
    </div>
  );
}
