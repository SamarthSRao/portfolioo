import type { Metadata } from "next";
import Shelf from "@/components/Shelf";

export const metadata: Metadata = {
  title: "Books",
  description: "Books I'm reading, and ones I've finished.",
};

export default function ShelfPage() {
  return <Shelf />;
}
