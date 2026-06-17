/**
 * @generated SignedSource<<bd1cc8f593a349f225a400a661b30caf>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type ObjectPermission = "EDIT" | "MANAGE_ACCESS" | "VIEW";
export type SettingsRolesPageQuery$variables = Record<PropertyKey, never>;
export type SettingsRolesPageQuery$data = {
  readonly objectRoles: ReadonlyArray<{
    readonly id: string;
    readonly isBuiltIn: boolean;
    readonly name: string;
    readonly permissions: ReadonlyArray<ObjectPermission>;
  }>;
};
export type SettingsRolesPageQuery = {
  response: SettingsRolesPageQuery$data;
  variables: SettingsRolesPageQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "alias": null,
    "args": null,
    "concreteType": "ObjectRole",
    "kind": "LinkedField",
    "name": "objectRoles",
    "plural": true,
    "selections": [
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "id",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "name",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "isBuiltIn",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "permissions",
        "storageKey": null
      }
    ],
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": [],
    "kind": "Fragment",
    "metadata": null,
    "name": "SettingsRolesPageQuery",
    "selections": (v0/*: any*/),
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [],
    "kind": "Operation",
    "name": "SettingsRolesPageQuery",
    "selections": (v0/*: any*/)
  },
  "params": {
    "cacheID": "2048185c02d1e3073d11116de9710aa3",
    "id": null,
    "metadata": {},
    "name": "SettingsRolesPageQuery",
    "operationKind": "query",
    "text": "query SettingsRolesPageQuery {\n  objectRoles {\n    id\n    name\n    isBuiltIn\n    permissions\n  }\n}\n"
  }
};
})();

(node as any).hash = "7868a4338d5dc956a0ad3010aa43345d";

export default node;
