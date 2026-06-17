"""Whether per-resource access control is enforcing.

Access control is a deployment-level feature flag. The environment value is read
by the process and treated as immutable for the lifetime of the app.
"""

from __future__ import annotations

from sqlalchemy.ext.asyncio import AsyncSession

from phoenix.config import get_env_access_control_enabled

ACCESS_CONTROL_ENABLED_KEY = "access_control.enabled"


async def enforcement_enabled(session: AsyncSession) -> bool:
    """Effective enforcement state for this process."""
    del session
    return get_env_access_control_enabled()
