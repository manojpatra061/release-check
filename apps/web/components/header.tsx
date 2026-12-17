import { cn } from "cn";

export function Header({ className }: { className?: string }) {
  return (
    <>
      <header
        className={cn(
          className,
          "mb-10 flex flex-col items-center justify-between",
        )}
      >
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          ReleaseCheck
        </h1>
        <p className="mt-2 text-gray-500">
          Your all-in-one release checklist tool
        </p>
      </header>
    </>
  );
}
