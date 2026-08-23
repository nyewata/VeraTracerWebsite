import { redirect } from "next/navigation";

/**
 * The platform itself lives behind an account, so /platform is an entry
 * point rather than a page — it hands straight off to sign-in.
 */
export default function PlatformPage() {
  redirect("/login");
}
