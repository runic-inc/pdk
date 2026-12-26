import fs from 'fs';
import path from 'path';
import exampleProjectProjectConfig from "../codegen/test_data/project_configs/project-config";
import contractConfigProjectProjectConfig from "../codegen/test_data/project_configs/project-config-contract-config";
import { ContractConfig } from "../types";
import { JSONProjectConfigLoader } from "./jsonProjectConfigLoader";

function withFieldDefaults(contract: string | ContractConfig) {
    if (typeof contract === 'string') return contract;
    return {
        ...contract,
        fields: contract.fields.map(field => ({ arrayLength: 1, visibility: 'public', ...field })),
    };
}

describe("JSONProjectConfigLoader", () => {
    it("should load a project config matching project-config.json", () => {
        const projectConfigPath = path.join(__dirname, '../codegen/test_data/project_configs/project-config.json');
        const projectJson = fs.readFileSync(projectConfigPath, 'utf-8');
        const loadedConfig = new JSONProjectConfigLoader().load(projectJson);

        // Build the expected config by merging in default plugins if they're missing.
        const expectedConfig = {
            ...exampleProjectProjectConfig,
            plugins: exampleProjectProjectConfig.plugins || [
                { name: 'ponder' },
                { name: 'react' }
            ]
        };

        expect(loadedConfig).toEqual(expectedConfig);
    });

    it("should load a project config matching project-config-contract-config.json", () => {
        const projectConfigPath = path.join(__dirname, '../codegen/test_data/project_configs/project-config-contract-config.json');
        const projectJson = fs.readFileSync(projectConfigPath, 'utf-8');
        const loadedConfig = new JSONProjectConfigLoader().load(projectJson);
        const { name, scopes, contracts } = contractConfigProjectProjectConfig;
        expect(loadedConfig.name).toEqual(name);
        expect(loadedConfig.scopes).toEqual(scopes);
        expect(loadedConfig.contracts).toEqual(Object.fromEntries(
            Object.entries(contracts).map(([key, contract]) => [key, withFieldDefaults(contract)])
        ));
    });
});
