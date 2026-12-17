"use client";

import { useQuery } from "@apollo/client/react";
import { GET_RELEASES } from "@/graphql/queries";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import { Eye, Trash } from "lucide-react";
import { Button, buttonVariants } from "../ui/button";

export function ReleaseList() {
  const { loading, error, data } = useQuery(GET_RELEASES);

  if (loading) return <p>Loading releases...</p>;

  if (error) return <p>{error.message}</p>;

  if (!data?.releases.length) {
    return <p>No releases found.</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="border border-black">
          {["Release", "Date", "Status"].map((tableHead) => (
            <TableHead key={tableHead} className="font-extrabold">
              {tableHead}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.releases.map((release) => (
          <TableRow key={release.id}>
            <TableCell className="font-medium">{release.name}</TableCell>
            <TableCell>
              {new Date(Number(release.date)).toLocaleDateString()}
            </TableCell>
            <TableCell>{release.status}</TableCell>
            <TableCell className="text-right">
              <Link href={`/release/${release.id}`} className={buttonVariants({variant: "outline"})}>
                <Eye />
              </Link>
            </TableCell>
            <TableCell className="text-right">
              <Button variant={"destructive"}>
                <Trash />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
