import { EditForm } from "@/components/admin/edit-form";
import { requireAdmin } from "@/lib/auth";
import { readSettings } from "@/lib/content";
import { settingsFields } from "@/lib/schema";

// Private pages wait for the session check, so there is nothing to show instantly
export const instant = false;

export default async function SettingsPage() {
  await requireAdmin();
  return (
    <>
      <header className="title"><h1>Réglages</h1></header>
      <EditForm groups={settingsFields} initial={{ ...(await readSettings()) }} target={null} />
    </>
  );
}
