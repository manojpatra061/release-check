import { ReleaseList } from "@/components/releases/release-list";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <header className="mb-10 flex flex-col items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            ReleaseCheck
          </h1>
          <p className="mt-2 text-gray-500">
            Your all-in-one release checklist tool
          </p>
        </header>
        <ReleaseList />
      </div>
    </main>
  );
}
