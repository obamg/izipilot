import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getMcpResourceUrl } from "@/lib/oauth-config";

// claude.ai deep link: opens the "Add custom connector" dialog pre-filled.
// Contract: github.com/anthropics/claude-ai-mcp/issues/74
function claudeConnectorLink(mcpUrl: string): string {
  const u = new URL("https://claude.ai/customize/connectors");
  u.searchParams.set("modal", "add-custom-connector");
  u.searchParams.set("connectorName", "IziPilot");
  u.searchParams.set("connectorUrl", mcpUrl);
  return u.toString();
}

export default async function ConnectClaudePage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const mcpUrl = getMcpResourceUrl();

  return (
    <div className="max-w-2xl space-y-4">
      <div>
        <h1 className="font-serif text-[20px] text-dark">Connecter Claude</h1>
        <p className="text-[11px] text-izi-gray mt-0.5">
          Donnez &agrave; Claude l&rsquo;acc&egrave;s &agrave; vos OKRs, alertes
          et t&acirc;ches IziPilot, avec vos droits habituels.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-border-soft p-5 space-y-4">
        <a
          href={claudeConnectorLink(mcpUrl)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex px-4 py-2.5 rounded-lg bg-teal text-white text-sm font-medium hover:bg-teal-dk transition-colors"
        >
          Connecter &agrave; Claude
        </a>

        <ol className="text-xs text-dark-md space-y-1.5 list-decimal pl-4">
          <li>Claude s&rsquo;ouvre avec le connecteur IziPilot d&eacute;j&agrave; rempli : cliquez sur &laquo;&nbsp;Ajouter&nbsp;&raquo;.</li>
          <li>Cliquez sur &laquo;&nbsp;Connecter&nbsp;&raquo; : vous revenez ici pour autoriser l&rsquo;acc&egrave;s.</li>
          <li>C&rsquo;est tout. Le connecteur marche aussi dans Claude Desktop et sur mobile.</li>
        </ol>
      </div>

      <div className="bg-white rounded-xl border border-border-soft p-5 space-y-2">
        <h2 className="text-sm font-medium text-dark-md">Claude Code</h2>
        <p className="text-[11px] text-izi-gray">
          Dans un terminal, puis tapez <code className="font-mono">/mcp</code> dans Claude Code pour vous connecter :
        </p>
        <pre className="text-[11px] font-mono bg-gray-lt rounded-lg p-3 overflow-x-auto select-all">
          {`claude mcp add --transport http izipilot ${mcpUrl}`}
        </pre>
      </div>
    </div>
  );
}
