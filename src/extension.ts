import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
  let disposable = vscode.commands.registerCommand("copy-namespace-class.copyToClipboard", () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showErrorMessage("No active editor found");
      return;
    }

    const document = editor.document;
    const text = document.getText();

    // Find namespace
    const namespaceMatch = text.match(/namespace\s+([^\s;]+)/);
    const namespace = namespaceMatch ? namespaceMatch[1] : "";

    // Find class name
    const classMatch = text.match(/class\s+(\w+)/);
    const className = classMatch ? classMatch[1] : "";

    if (!namespace || !className) {
      vscode.window.showErrorMessage("Could not find namespace or class name");
      return;
    }

    // Convert namespace to double backslashes and combine with class name
    const fullPath = `${namespace.replace(/\\/g, "\\\\")}\\\\${className}`;

    // Copy to clipboard
    vscode.env.clipboard.writeText(fullPath).then(() => {
      vscode.window.showInformationMessage(`Copied to clipboard: ${fullPath}`);
    });
  });

  context.subscriptions.push(disposable);
}

export function deactivate() {}
