declare global {
  interface Window {
    ideBridge?: {
      getSelection: () => Promise<string>;
      insertText: (text: string) => void;
      copyToClipboard: (text: string) => void;
    };
    navigateToTool?: (toolId: string) => void;
  }
}

export function getEditorSelection(): Promise<string> {
  if (window.ideBridge) return window.ideBridge.getSelection();
  return Promise.resolve("");
}

export function insertIntoEditor(text: string): void {
  window.ideBridge?.insertText(text);
}

export function copyToClipboard(text: string): void {
  if (window.ideBridge) {
    window.ideBridge.copyToClipboard(text);
  } else {
    navigator.clipboard.writeText(text).catch(() => {});
  }
}

export const isInIDE = (): boolean => !!window.ideBridge;
