import ts from 'typescript';
import fs from 'fs';
import path from 'path';
import exampleProjectProjectConfig from "../codegen/test_data/project_configs/project-config";
import contractConfigProjectProjectConfig from "../codegen/test_data/project_configs/project-config-contract-config";
import { TSProjectConfigGen } from "./tsProjectConfigGen";

// Ignore formatting between tokens, preserving whitespace inside strings.
function tokens(source: string) {
    const scanner = ts.createScanner(ts.ScriptTarget.Latest, true, ts.LanguageVariant.Standard, source);
    const result: string[] = [];
    while (scanner.scan() !== ts.SyntaxKind.EndOfFileToken) result.push(scanner.getTokenText());
    return result;
}

describe("TypeScriptProjectConfigGen", () => {
    it("should generate a project config matching project-config.ts plus default plugins", () => {
        // Generate the TypeScript code
        const genString = new TSProjectConfigGen().gen(exampleProjectProjectConfig);

        // Read the content of the actual project-config.ts file
        const projectConfigPath = path.join(__dirname, '../codegen/test_data/project_configs/project-config.ts');
        const actualFileContent = fs.readFileSync(projectConfigPath, 'utf-8');

        // Create expected content by adding plugins section
        const expectedContent = actualFileContent
            .replace(
                'contracts: {\n        "Contract1": "config1.json",\n        "Contract2": "config2.json"\n    }',
                'contracts: {\n        "Contract1": "config1.json",\n        "Contract2": "config2.json"\n    },\n    plugins: [\n        { name: \'ponder\' },\n        { name: \'react\' }\n    ]'
            );

        expect(tokens(genString)).toEqual(tokens(expectedContent));
    });

    it("should generate a project config matching project-config-contract-config.ts", () => {
        // Generate the TypeScript code
        const genString = new TSProjectConfigGen().gen(contractConfigProjectProjectConfig);

        // Read the content of the actual project-config-contract-config.ts file
        const projectConfigPath = path.join(__dirname, '../codegen/test_data/project_configs/project-config-contract-config.ts');
        const actualFileContent = fs.readFileSync(projectConfigPath, 'utf-8');

        expect(tokens(genString)).toEqual(tokens(actualFileContent));
    });
});
