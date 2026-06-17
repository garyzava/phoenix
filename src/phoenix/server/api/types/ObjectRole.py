import enum

import strawberry
from strawberry.relay import Node, NodeID

from phoenix.db import models
from phoenix.server.access import Permission


@strawberry.enum
class ObjectPermission(enum.Enum):
    """What an object role lets a subject do on a granted resource."""

    VIEW = Permission.OBJ_VIEW.value
    EDIT = Permission.OBJ_EDIT.value
    MANAGE_ACCESS = Permission.OBJ_MANAGE_ACCESS.value


@strawberry.type
class ObjectRole(Node):
    """A named bundle of object-level permissions, attachable to a grant. Built-in
    presets are immutable; custom object roles are editable."""

    id: NodeID[int]
    name: str
    is_built_in: bool
    permissions: list[ObjectPermission]


def to_gql_object_role(role: models.ObjectRole) -> ObjectRole:
    permissions = []
    for row in role.permissions:
        try:
            permissions.append(ObjectPermission(row.permission))
        except ValueError:
            continue
    return ObjectRole(
        id=role.id,
        name=role.name,
        is_built_in=role.is_built_in,
        permissions=sorted(permissions, key=lambda p: p.value),
    )
