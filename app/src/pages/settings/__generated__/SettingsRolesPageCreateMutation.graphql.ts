/**
 * @generated SignedSource<<829b2e44499defac97df28662d58d2eb>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type ObjectPermission = "EDIT" | "MANAGE_ACCESS" | "VIEW";
export type CreateObjectRoleInput = {
  name: string;
  permissions: ReadonlyArray<ObjectPermission>;
};
export type SettingsRolesPageCreateMutation$variables = {
  input: CreateObjectRoleInput;
};
export type SettingsRolesPageCreateMutation$data = {
  readonly createObjectRole: {
    readonly __typename: "ObjectRoleMutationPayload";
  };
};
export type SettingsRolesPageCreateMutation = {
  response: SettingsRolesPageCreateMutation$data;
  variables: SettingsRolesPageCreateMutation$variables;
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
    "name": "createObjectRole",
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
    "name": "SettingsRolesPageCreateMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "SettingsRolesPageCreateMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "e914ef7a584f5d6252caea0a05d8a987",
    "id": null,
    "metadata": {},
    "name": "SettingsRolesPageCreateMutation",
    "operationKind": "mutation",
    "text": "mutation SettingsRolesPageCreateMutation(\n  $input: CreateObjectRoleInput!\n) {\n  createObjectRole(input: $input) {\n    __typename\n  }\n}\n"
  }
};
})();

(node as any).hash = "aad3cd5a7628c2b83f215c9e974a4ef6";

export default node;
