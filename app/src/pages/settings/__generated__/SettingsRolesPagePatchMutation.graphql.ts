/**
 * @generated SignedSource<<e37340e96189832d8fe8bafa82f65d08>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type ObjectPermission = "EDIT" | "MANAGE_ACCESS" | "VIEW";
export type PatchObjectRoleInput = {
  id: string;
  name?: string | null;
  permissions?: ReadonlyArray<ObjectPermission> | null;
};
export type SettingsRolesPagePatchMutation$variables = {
  input: PatchObjectRoleInput;
};
export type SettingsRolesPagePatchMutation$data = {
  readonly patchObjectRole: {
    readonly __typename: "ObjectRoleMutationPayload";
  };
};
export type SettingsRolesPagePatchMutation = {
  response: SettingsRolesPagePatchMutation$data;
  variables: SettingsRolesPagePatchMutation$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "input"
  }
],
v1 = [
  {
    "alias": null,
    "args": [
      {
        "kind": "Variable",
        "name": "input",
        "variableName": "input"
      }
    ],
    "concreteType": "ObjectRoleMutationPayload",
    "kind": "LinkedField",
    "name": "patchObjectRole",
    "plural": false,
    "selections": [
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "__typename",
        "storageKey": null
      }
    ],
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "SettingsRolesPagePatchMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "SettingsRolesPagePatchMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "8a2a825e44476c5f8c24f2267d9cb54e",
    "id": null,
    "metadata": {},
    "name": "SettingsRolesPagePatchMutation",
    "operationKind": "mutation",
    "text": "mutation SettingsRolesPagePatchMutation(\n  $input: PatchObjectRoleInput!\n) {\n  patchObjectRole(input: $input) {\n    __typename\n  }\n}\n"
  }
};
})();

(node as any).hash = "e81beafc88199df1a375e0ba445a3424";

export default node;
