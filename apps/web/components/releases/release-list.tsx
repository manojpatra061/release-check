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
import { CreateNewReleaseDialog } from "./create-release-dialog";

export function ReleaseList() {
  const { loading, error, data } = useQuery(GET_RELEASES);

  if (loading) return <p>Loading releases...</p>;

  if (error) return <p>{error.message}</p>;

  if (!data?.releases.length) {
    return <p>No releases found.</p>;
  }

  return (
    <div>
      <div className="flex flex-row justify-between items-center">
        <h1>All releases</h1>
        <CreateNewReleaseDialog />
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-25">Release</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Status</TableHead>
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
                <a href="#">view</a>
              </TableCell>
              <TableCell className="text-right">Delete</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
