import { CreateNewReleaseDialog } from "@/components/releases/create-release-dialog";
import { ReleaseList } from "@/components/releases/release-list";
import { cn } from "cn";

export default function Home() {
  return (
    <>
      <div className={cn("mb-2 flex flex-row justify-between items-center")}>
        <p className="text-xl font-bold">All releases</p>
        <CreateNewReleaseDialog />
      </div>
      <ReleaseList />
    </>
  );
}
