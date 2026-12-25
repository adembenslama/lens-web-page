import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { Logo } from "@/components/logo";
import { isAdmin, isConfigured } from "@/lib/auth";

// Private pages wait for the session check, so there is nothing to show instantly
export const instant = false;

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="login">
      <Logo />
      <h1>Tableau de bord</h1>
      {isConfigured() ? (
        <LoginForm />
      ) : (
        <p>Pour activer l’accès, renseignez <code>ADMIN_PASSWORD</code> (12 caractères au moins) et <code>SESSION_SECRET</code> (32 au moins) dans les variables d’environnement, puis redémarrez le site.</p>
      )}
    </main>
  );
}
