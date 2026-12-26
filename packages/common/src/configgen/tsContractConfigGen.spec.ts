import fs from "fs";
import path from "path";
import { parseJson } from "../codegen/contractSchemaJsonParser";
import { TSContractConfigGen } from "./tsContractConfigGen";
import { ContractSchemaImpl } from "../codegen/contractSchema";

describe("TypeScriptContractConfigGen", () => {
    const dir = path.join(__dirname, "../codegen/test_data");
    const fixtures = fs.readdirSync(dir)
        .filter(file => file.endsWith(".ts"))
        .map(file => path.basename(file, ".ts"))
        .filter(name => fs.existsSync(path.join(dir, name + ".json")));

    it.each(fixtures)("should generate matching TypeScript for %s", name => {
        const json = fs.readFileSync(path.join(dir, name + ".json"), "utf8");
        const schema = new ContractSchemaImpl(parseJson(JSON.parse(json)));
        // Compare the entire emitted module, including URLs, field options and the export.
        expect(new TSContractConfigGen().gen(schema)).toMatchSnapshot();
    });
});
