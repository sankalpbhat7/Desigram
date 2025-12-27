import { Feed } from "@/features/feed/components/Feed";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const session = await auth();
  if (!session) redirect("/login");

  return (
    <div className="container max-w-2xl py-8">
      <Feed />
    </div>
  );
}
