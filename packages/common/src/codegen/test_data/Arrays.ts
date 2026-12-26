import { ContractConfig, Feature, FunctionConfig } from "@patchworkdev/common/types";

const config: ContractConfig = {
    "scopeName": "test",
    "name": "Arrays",
    "symbol": "ARRAYS",
    "baseURI": "https://mything/my/",
    "schemaURI": "https://mything/my-metadata.json",
    "imageURI": "https://mything/my/{tokenID}.png",
    "features": [],
    "fields": [
        {
            "id": 1,
            "key": "names",
            "type": "char8",
            "arrayLength": 4,
            "visibility": "public",
            "description": "Names",
        },
        {
            "id": 2,
            "key": "u16array",
            "type": "uint16",
            "arrayLength": 32,
            "visibility": "public",
            "description": "Uint16 array",
        },
        {
            "id": 3,
            "permissionId": 1,
            "key": "fieldu128a",
            "type": "uint128",
            "visibility": "public",
            "description": "Some Uint128",
            "functionConfig": FunctionConfig.STORE,
        },
        {
            "id": 4,
            "permissionId": 2,
            "key": "fieldu128b",
            "type": "uint128",
            "visibility": "public",
            "description": "Some Uint128",
            "functionConfig": FunctionConfig.ALL,
        },
        {
            "id": 5,
            "permissionId": 3,
            "key": "fieldu32",
            "type": "uint32",
            "visibility": "public",
            "description": "Some Uint32",
            "functionConfig": FunctionConfig.NONE,
        },
        {
            "id": 6,
            "key": "c8",
            "type": "char8",
            "visibility": "public",
            "description": "c8",
            "functionConfig": FunctionConfig.LOAD,
        }
    ]
}
export default config;
