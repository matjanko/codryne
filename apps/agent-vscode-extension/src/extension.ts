import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.commands.registerCommand('codryneAgent.open', () => {
      void vscode.window.showInformationMessage('Codryne Agent');
    }),
  );
}

export function deactivate(): void {}
