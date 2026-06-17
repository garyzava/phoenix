/**
 * @generated SignedSource<<eeaf872fa8eb8ba47f18f454b651d695>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest } from 'relay-runtime';
export type DeleteObjectRoleInput = {
  id: string;
};
export type SettingsRolesPageDeleteMutation$variables = {
  input: DeleteObjectRoleInput;
};
export type SettingsRolesPageDeleteMutation$data = {
  readonly deleteObjectRole: {
    readonly __typename: "ObjectRoleMutationPayload";
  };
};
export type SettingsRolesPageDeleteMutation = {
  response: SettingsRolesPageDeleteMutation$data;
  variables: SettingsRolesPageDeleteMutation$variables;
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
    "name": "deleteObjectRole",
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
    "name": "SettingsRolesPageDeleteMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "SettingsRolesPageDeleteMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "6932e3f9fd8a92bd367d1c2f403beeec",
    "id": null,
    "metadata": {},
    "name": "SettingsRolesPageDeleteMutation",
    "operationKind": "mutation",
    "text": "mutation SettingsRolesPageDeleteMutation(\n  $input: DeleteObjectRoleInput!\n) {\n  deleteObjectRole(input: $input) {\n    __typename\n  }\n}\n"
  }
};
})();

(node as any).hash = "a005945cfd7e03885f0f7cf83d42b579";

export default node;
