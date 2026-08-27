type AuthCardProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export function AuthCard({ title, description, children }: AuthCardProps) {
  return (
    <div className="mx-auto w-full max-w-md">
      <div className="surface-raised p-8">
        <div className="mb-6 flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-[-0.025em] text-foreground">
            {title}
          </h1>
          <p className="text-sm text-muted">{description}</p>
        </div>
        {children}
      </div>
    </div>
  );
}
