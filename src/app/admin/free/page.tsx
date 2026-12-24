import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getSession } from "@/nx/auth";
import { storageMode } from "@/nx/store";
import { FreeAdmin } from "@/free/admin-view";
import { listForAdmin } from "@/free/store";

export const metadata: Metadata = { title: "Free builder customers", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

/* /admin/free: everyone who registered on the free website builder, with
   their project. Same door as /admin: with a database only the owner. */
export default async function FreeAdminPage() {
  const mode = storageMode();
  const session = getSession();
  if (mode === "neon" && (!session || session.role !== "owner")) redirect("/panel");
  const rows = mode === "browser" ? [] : await listForAdmin();
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <FreeAdmin initial={rows} />
    </div>
  );
}
