import * as vscode from "vscode";
import * as path from "path";
import * as fs from "fs";

let currentPanel: vscode.WebviewPanel | undefined;

export function activate(context: vscode.ExtensionContext) {
  const sidebarProvider = new DevGearSidebarProvider(context.extensionUri);

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider("devgear.sidebar", sidebarProvider, {
      webviewOptions: { retainContextWhenHidden: true },
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("devgear.open", () => {
      openPanel(context);
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("devgear.openTool", async () => {
      const tools = [
        "json-formatter", "yaml-formatter", "sql-formatter",
        "base64", "url-codec", "html-entity", "jwt-decoder", "aes-des",
        "unicode-converter", "hex-string",
        "text-counter", "text-transform", "text-diff", "lorem-generator",
        "timestamp", "number-base", "color-converter", "css-unit",
        "css-gradient", "css-shadow", "css-radius", "data-rate",
        "json-csv", "sql-to-java", "curl-to-code", "json-to-code",
        "uuid-generator", "password-generator", "hash-generator",
        "random-generator", "keypair-gen",
        "regex-tester", "cron-parser", "subnet-calc", "http-status",
      ];
      const pick = await vscode.window.showQuickPick(tools, {
        placeHolder: "Select a tool to open",
      });
      if (pick) {
        openPanel(context, pick);
      }
    })
  );
}

function openPanel(context: vscode.ExtensionContext, toolId?: string) {
  if (currentPanel) {
    currentPanel.reveal(vscode.ViewColumn.One);
    if (toolId) {
      currentPanel.webview.postMessage({ type: "navigate", toolId });
    }
    return;
  }

  currentPanel = vscode.window.createWebviewPanel(
    "devgear",
    "DevGear",
    vscode.ViewColumn.One,
    {
      enableScripts: true,
      retainContextWhenHidden: true,
      localResourceRoots: [
        vscode.Uri.joinPath(context.extensionUri, "dist", "web"),
      ],
    }
  );

  currentPanel.webview.html = getWebviewContent(
    currentPanel.webview,
    context.extensionUri,
    toolId
  );

  currentPanel.onDidDispose(() => {
    currentPanel = undefined;
  });

  vscode.window.onDidChangeActiveColorTheme(() => {
    currentPanel?.webview.postMessage({
      type: "theme",
      dark: isDarkTheme(),
    });
  });
}

function isDarkTheme(): boolean {
  return (
    vscode.window.activeColorTheme.kind === vscode.ColorThemeKind.Dark ||
    vscode.window.activeColorTheme.kind === vscode.ColorThemeKind.HighContrastDark
  );
}

function getVSCodeLang(): string {
  return vscode.env.language.startsWith("zh") ? "zh" : "en";
}

function getWebviewContent(
  webview: vscode.Webview,
  extensionUri: vscode.Uri,
  initialTool?: string
): string {
  const webDir = vscode.Uri.joinPath(extensionUri, "dist", "web");
  const indexPath = path.join(webDir.fsPath, "index.html");

  if (!fs.existsSync(indexPath)) {
    return `<html><body><h2>DevGear web UI not built.</h2><p>Run <code>npm run build:web</code> in the extension directory.</p></body></html>`;
  }

  let html = fs.readFileSync(indexPath, "utf-8");

  html = html.replace(/(href|src)="\.?\/?/g, (match, attr) => {
    return `${attr}="${webview.asWebviewUri(webDir)}/`;
  });

  const dark = isDarkTheme();
  const lang = getVSCodeLang();

  const initScript = `
    <script>
      window.ideLanguage = "${lang}";
      (function() {
        if (${dark}) document.documentElement.setAttribute("data-theme", "dark");
        window.addEventListener("message", function(e) {
          var msg = e.data;
          if (msg.type === "theme") {
            document.documentElement.setAttribute("data-theme", msg.dark ? "dark" : "light");
            document.documentElement.removeAttribute("data-theme");
            if (msg.dark) document.documentElement.setAttribute("data-theme", "dark");
          }
          if (msg.type === "navigate" && window.navigateToTool) {
            window.navigateToTool(msg.toolId);
          }
          if (msg.type === "setLanguage" && window.setLanguage) {
            window.setLanguage(msg.lang);
          }
        });
      })();
      ${initialTool ? `window.__initialTool = "${initialTool}";` : ""}
    </script>`;

  html = html.replace("</head>", `${initScript}\n</head>`);

  return html;
}

class DevGearSidebarProvider implements vscode.WebviewViewProvider {
  constructor(private readonly extensionUri: vscode.Uri) {}

  resolveWebviewView(
    webviewView: vscode.WebviewView,
    _context: vscode.WebviewViewResolveContext,
    _token: vscode.CancellationToken
  ) {
    webviewView.webview.options = {
      enableScripts: true,
      localResourceRoots: [
        vscode.Uri.joinPath(this.extensionUri, "dist", "web"),
      ],
    };

    webviewView.webview.html = getWebviewContent(
      webviewView.webview,
      this.extensionUri
    );

    vscode.window.onDidChangeActiveColorTheme(() => {
      webviewView.webview.postMessage({
        type: "theme",
        dark: isDarkTheme(),
      });
    });
  }
}

export function deactivate() {}
