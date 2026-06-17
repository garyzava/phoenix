from typing import Optional

import strawberry
from sqlalchemy import delete, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import joinedload
from strawberry import UNSET
from strawberry.relay import GlobalID
from strawberry.types import Info

from phoenix.db import models
from phoenix.server.api.auth import IsAdmin, IsLocked, IsNotReadOnly, IsNotViewer
from phoenix.server.api.context import Context
from phoenix.server.api.exceptions import BadRequest, Conflict, NotFound
from phoenix.server.api.queries import Query
from phoenix.server.api.types.node import from_global_id_with_expected_type
from phoenix.server.api.types.ObjectRole import ObjectPermission, ObjectRole, to_gql_object_role


@strawberry.input
class CreateObjectRoleInput:
    name: str
    permissions: list[ObjectPermission]


@strawberry.input
class PatchObjectRoleInput:
    id: GlobalID
    name: Optional[str] = UNSET
    permissions: Optional[list[ObjectPermission]] = UNSET


@strawberry.input
class DeleteObjectRoleInput:
    id: GlobalID


@strawberry.type
class ObjectRoleMutationPayload:
    object_role: Optional[ObjectRole]
    query: Query


async def _load(session: AsyncSession, role_id: int) -> models.ObjectRole:
    # populate_existing refreshes the identity-mapped object so a permissions
    # collection loaded earlier in the request reflects an intervening edit.
    role: Optional[models.ObjectRole] = await session.scalar(
        select(models.ObjectRole)
        .options(joinedload(models.ObjectRole.permissions))
        .where(models.ObjectRole.id == role_id)
        .execution_options(populate_existing=True)
    )
    if role is None:
        raise NotFound(f"Unknown object role: {role_id}")
    return role


def _object_role_rowid(role_id: GlobalID) -> int:
    try:
        return from_global_id_with_expected_type(role_id, ObjectRole.__name__)
    except ValueError:
        raise NotFound(f"Unknown object role: {role_id}") from None


async def _set_permissions(
    session: AsyncSession, role_id: int, permissions: list[ObjectPermission]
) -> None:
    """Replace a role's permissions. Delete-then-add with a flush between, so
    re-setting a permission a role already has doesn't trip the unique constraint
    (the ORM would otherwise insert the new row before deleting the old)."""
    await session.execute(
        delete(models.ObjectRolePermission).where(
            models.ObjectRolePermission.object_role_id == role_id
        )
    )
    await session.flush()
    session.add_all(
        models.ObjectRolePermission(object_role_id=role_id, permission=p.value)
        for p in dict.fromkeys(permissions)
    )
    await session.flush()


@strawberry.type
class ObjectRoleMutationMixin:
    @strawberry.mutation(permission_classes=[IsNotReadOnly, IsNotViewer, IsAdmin, IsLocked])  # type: ignore
    async def create_object_role(
        self, info: Info[Context, None], input: CreateObjectRoleInput
    ) -> ObjectRoleMutationPayload:
        name = input.name.strip()
        if not name:
            raise BadRequest("Role name cannot be empty.")
        if not input.permissions:
            raise BadRequest("A role must have at least one permission.")
        async with info.context.db() as session:
            if await session.scalar(
                select(models.ObjectRole.id).where(models.ObjectRole.name == name)
            ):
                raise Conflict(f"A role named {name!r} already exists.")
            role = models.ObjectRole(name=name, is_built_in=False)
            session.add(role)
            await session.flush()
            await _set_permissions(session, role.id, input.permissions)
            role = await _load(session, role.id)
            gql = to_gql_object_role(role)
        return ObjectRoleMutationPayload(object_role=gql, query=Query())

    @strawberry.mutation(permission_classes=[IsNotReadOnly, IsNotViewer, IsAdmin, IsLocked])  # type: ignore
    async def patch_object_role(
        self, info: Info[Context, None], input: PatchObjectRoleInput
    ) -> ObjectRoleMutationPayload:
        async with info.context.db() as session:
            role = await _load(session, _object_role_rowid(input.id))
            if role.is_built_in:
                raise BadRequest("Built-in roles cannot be edited.")
            if input.name is not UNSET and input.name is not None:
                name = input.name.strip()
                if not name:
                    raise BadRequest("Role name cannot be empty.")
                clash = await session.scalar(
                    select(models.ObjectRole.id).where(
                        models.ObjectRole.name == name, models.ObjectRole.id != role.id
                    )
                )
                if clash:
                    raise Conflict(f"A role named {name!r} already exists.")
                role.name = name
            if input.permissions is not UNSET and input.permissions is not None:
                if not input.permissions:
                    raise BadRequest("A role must have at least one permission.")
                await _set_permissions(session, role.id, input.permissions)
            await session.flush()
            role = await _load(session, role.id)
            gql = to_gql_object_role(role)
        return ObjectRoleMutationPayload(object_role=gql, query=Query())

    @strawberry.mutation(permission_classes=[IsNotReadOnly, IsNotViewer, IsAdmin, IsLocked])  # type: ignore
    async def delete_object_role(
        self, info: Info[Context, None], input: DeleteObjectRoleInput
    ) -> ObjectRoleMutationPayload:
        async with info.context.db() as session:
            role = await _load(session, _object_role_rowid(input.id))
            if role.is_built_in:
                raise BadRequest("Built-in roles cannot be deleted.")
            # Grants referencing this role fall back to view (acls.role_id ON DELETE
            # SET NULL), so removing a role never orphans or deletes a grant.
            await session.execute(delete(models.ObjectRole).where(models.ObjectRole.id == role.id))
        return ObjectRoleMutationPayload(object_role=None, query=Query())
