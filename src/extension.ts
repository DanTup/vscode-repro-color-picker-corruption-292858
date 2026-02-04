import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {

	context.subscriptions.push(vscode.languages.registerColorProvider({ scheme: "file" }, {
		async provideDocumentColors(document, token) {
			await new Promise((resolve) => setTimeout(resolve, 10000));

			const result: vscode.ColorInformation[] = [];
			const text = document.getText();
			const regex = /red/g;
			let match;
			while ((match = regex.exec(text))) {
				const startPos = document.positionAt(match.index);
				const endPos = document.positionAt(match.index + match[0].length);
				const range = new vscode.Range(startPos, endPos);
				result.push(new vscode.ColorInformation(range, new vscode.Color(1, 0, 0, 1)));
			}


			return result;
		},

		async provideColorPresentations(color, context, token) {
			const result: vscode.ColorPresentation[] = [];

			result.push(new vscode.ColorPresentation("#ff0000"));
			result.push(new vscode.ColorPresentation("red"));

			return result;
		},
	}));
}

export function deactivate() { }
