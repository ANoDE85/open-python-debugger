import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
    const factory: vscode.DebugAdapterDescriptorFactory = {
        createDebugAdapterDescriptor(
            session: vscode.DebugSession
        ): vscode.ProviderResult<vscode.DebugAdapterDescriptor> {

            const config = session.configuration;

            const workspaceFolder = vscode.workspace.getWorkspaceFolder(
                session.workspaceFolder?.uri ?? vscode.Uri.file(config.program)
            );

            const workspacePath = workspaceFolder?.uri.fsPath;

            const python =
                config.python ??
                (workspacePath
                    ? vscode.Uri.joinPath(
                        vscode.Uri.file(workspacePath),
                        ".venv/bin/python"
                    ).fsPath
                    : "python3");

            return new vscode.DebugAdapterExecutable(
                python,
                ["-m", "debugpy.adapter"],
                {
                    cwd: config.cwd ?? workspacePath
                }
            );
        }
    };

    context.subscriptions.push(
        vscode.debug.registerDebugAdapterDescriptorFactory(
            "open-python",
            factory
        )
    );
}

export function deactivate() {}