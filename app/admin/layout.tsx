import { notFound } from "next/navigation";
import { cmsEnabled } from "@/lib/cms";

// Read the switch on every request, so turning CMS_ENABLED on or off in Vercel takes effect on redeploy
// without code changes.
export const dynamic = "force-dynamic";

/** While the CMS is unwired (CMS_ENABLED not "true"), the whole admin area doesn't exist. */
export default function AdminRoot({ children }: { children: React.ReactNode }) {
  if (!cmsEnabled()) notFound();
  return children;
}
