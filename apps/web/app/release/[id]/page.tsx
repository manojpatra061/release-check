import { DisplayRelease } from "@/components/releases/display-release";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import Link from "next/link";

export default async function ReleasePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="container mx-auto max-w-4xl space-y-8 p-6">
      <div className="flex justify-between">
        <Link href="/">← Back to all releases</Link>
        <Button variant="destructive">
          <span>Delete</span>
          <Trash />
        </Button>
      </div>
      <DisplayRelease id={id} />
    </div>
  );
}
