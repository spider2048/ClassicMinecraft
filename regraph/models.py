"""Input models exposed through MCP and reused by the CLI."""

from typing import Any, Literal

from pydantic import BaseModel, ConfigDict, Field


class NodeInput(BaseModel):
    model_config = ConfigDict(extra="forbid")

    codepath_id: str = Field(description="Stable, unique, human-readable node id")
    kind: str = Field(
        default="artifact",
        description="Node kind; project-specific. project/subproject/artifact are defaults, not a closed set",
    )
    name: str | None = Field(default=None, description="Human display name")
    description: str | None = Field(
        default=None,
        description="Short process/source summary recorded after decompilation",
    )
    source_node_id: str | None = None
    source_ref: str | None = None
    source_attrs: str | dict[str, Any] | None = Field(
        default=None, description="JSON string or object; stored as a JSON string"
    )
    source_hash: str | None = None
    decompile_status: Literal[
        "todo", "active", "analysed", "done", "blocked", "skipped"
    ] = "todo"
    status_event: str | dict[str, Any] | None = Field(
        default=None, description="JSON string or object; stored as a JSON string"
    )
    note: str | None = None
    rank: int | None = None
    depth: int | None = None
    attrs: dict[str, str] | None = None


class EdgeInput(BaseModel):
    model_config = ConfigDict(extra="forbid")

    id: str = Field(description="Stable, unique edge id")
    src_id: str = Field(description="Source node codepath_id")
    dst_id: str = Field(description="Destination node codepath_id")
    kind: Literal["contains", "depends_on", "references", "derives_from"]
    name: str | None = None
    confidence: float = Field(default=1.0, ge=0.0, le=1.0)
    source_ref: str | None = None
    source_attrs: str | dict[str, Any] | None = None
    note: str | None = None
    attrs: dict[str, str] | None = None
