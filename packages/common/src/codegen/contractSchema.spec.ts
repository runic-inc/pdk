import { ContractConfig } from "../types";
import { ContractSchema, ContractSchemaImpl } from "./contractSchema";


describe('contractSchemas', () => {
    it(`should do defaults with no fields or features`, () => {
        let config: ContractConfig = {
            scopeName: "test",
            name: "aname",
            symbol: "SYM",
            baseURI: "https://testthing.xyz",
            schemaURI: "https://testthing.xyz",
            imageURI: "https://testthing.xyz/images",
            fields: [],
            features: [],
            fragments: []
        }
        let schema: ContractSchema = new ContractSchemaImpl(config);
        expect(schema.scopeName).toEqual(config.scopeName);
        expect(schema.name).toEqual(config.name);
        expect(schema.symbol).toEqual(config.symbol);
        expect(schema.schemaURI).toEqual(config.schemaURI);
        expect(schema.imageURI).toEqual(config.imageURI);
    });

    it(`should leave well ordered fields in place`, () => {
        let config: ContractConfig = {
            scopeName: "test",
            name: "aname",
            symbol: "SYM",
            baseURI: "https://testthing.xyz",
            schemaURI: "https://testthing.xyz",
            imageURI: "https://testthing.xyz/images",
            fields: [
                {id: 1, permissionId: 0, type: "char32", arrayLength: 1, visibility: "public", key: "name", description: ""},
                {id: 2, permissionId: 0, type: "uint128", arrayLength: 1, visibility: "public", key: "count", description: ""},
            ],
            features: [],
            fragments: []
        }
        let schema: ContractSchema = new ContractSchemaImpl(config);
        expect(schema.storage.fields.map(field => field.key)).toStrictEqual(["name", "count"]);
        expect(schema.storage.slots.map(slot => slot.fieldIDs)).toStrictEqual([[1], [2]]);
    });

    it(`should reorder fields`, () => {
        let config: ContractConfig = {
            scopeName: "test",
            name: "aname",
            symbol: "SYM",
            baseURI: "https://testthing.xyz",
            schemaURI: "https://testthing.xyz",
            imageURI: "https://testthing.xyz/images",
            fields: [
                {id: 1, permissionId: 0, type: "uint16", arrayLength: 1, visibility: "public", key: "little", description: ""},
                {id: 2, permissionId: 0, type: "uint128", arrayLength: 1, visibility: "public", key: "count", description: ""},
                {id: 3, permissionId: 0, type: "char32", arrayLength: 1, visibility: "public", key: "name", description: ""},
            ],
            features: [],
            fragments: []
        }
        let schema: ContractSchema = new ContractSchemaImpl(config);
        expect(schema.storage.fields.map(field => field.key)).toStrictEqual(["name", "count", "little"]);
        expect(schema.storage.slots.map(slot => slot.fieldIDs)).toStrictEqual([[3], [2, 1]]);
    });

    it(`should pack fields well`, () => {
        let config: ContractConfig = {
            scopeName: "test",
            name: "aname",
            symbol: "SYM",
            baseURI: "https://testthing.xyz",
            schemaURI: "https://testthing.xyz",
            imageURI: "https://testthing.xyz/images",
            fields: [
                {id: 1, permissionId: 0, type: "uint256", arrayLength: 1, visibility: "public", key: "k1", description: ""},
                {id: 2, permissionId: 0, type: "uint128", arrayLength: 1, visibility: "public", key: "k2", description: ""},
                {id: 3, permissionId: 0, type: "uint64", arrayLength: 1, visibility: "public", key: "k3", description: ""},
                {id: 4, permissionId: 0, type: "uint32", arrayLength: 1, visibility: "public", key: "k4", description: ""},
                {id: 5, permissionId: 0, type: "uint16", arrayLength: 1, visibility: "public", key: "k5", description: ""},
                {id: 6, permissionId: 0, type: "uint8", arrayLength: 1, visibility: "public", key: "k6", description: ""},
                {id: 7, permissionId: 0, type: "uint8", arrayLength: 1, visibility: "public", key: "k7", description: ""},
            ],
            features: [],
            fragments: []
        }
        let schema: ContractSchema = new ContractSchemaImpl(config);
        expect(schema.storage.fields.map(field => field.key)).toStrictEqual(["k1", "k2", "k3", "k4", "k5", "k6", "k7"]);
        expect(schema.storage.slots.map(slot => slot.fieldIDs)).toStrictEqual([[1], [2, 3, 4, 5, 6, 7]]);
    });

    it(`should start static arrays at 0 even if they fit`, () => {
        let config: ContractConfig = {
            scopeName: "test",
            name: "aname",
            symbol: "SYM",
            baseURI: "https://testthing.xyz",
            schemaURI: "https://testthing.xyz",
            imageURI: "https://testthing.xyz/images",
            fields: [
                {id: 1, permissionId: 0, type: "uint128", arrayLength: 1, visibility: "public", key: "count", description: ""},
                {id: 2, permissionId: 0, type: "uint16", arrayLength: 4, visibility: "public", key: "arr", description: ""},
            ],
            features: [],
            fragments: []
        }
        let schema: ContractSchema = new ContractSchemaImpl(config);
        expect(schema.storage.fields.map(field => field.key)).toStrictEqual(["count", "arr"]);
        expect(schema.storage.slots.map(slot => slot.fieldIDs)).toStrictEqual([[1], [2]]);
    });

    it(`should arrange arrays to the end`, () => {
        let config: ContractConfig = {
            scopeName: "test",
            name: "aname",
            symbol: "SYM",
            baseURI: "https://testthing.xyz",
            schemaURI: "https://testthing.xyz",
            imageURI: "https://testthing.xyz/images",
            fields: [
                {id: 2, permissionId: 0, type: "uint16", arrayLength: 4, visibility: "public", key: "arr", description: ""},
                {id: 1, permissionId: 0, type: "uint128", arrayLength: 1, visibility: "public", key: "count", description: ""},
            ],
            features: [],
            fragments: []
        }
        let schema: ContractSchema = new ContractSchemaImpl(config);
        expect(schema.storage.fields.map(field => field.key)).toStrictEqual(["count", "arr"]);
        expect(schema.storage.slots.map(slot => slot.fieldIDs)).toStrictEqual([[1], [2]]);
    });

    // TODO should handle char64
    // TODO secondary order fill gaps
    // TODO add group ID option (must be 256 bits or below)

    // TODO codegen should:
    // -- for field, get the field, get the slot, make masks and stuff to do the whole slot
    // -- for packer, just go slot by slot and pack up each field.
});