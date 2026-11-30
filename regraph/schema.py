"""LadybugDB schema and controlled vocabularies for regraph."""

NODE_TABLE = "Node"
EDGE_TABLE = "Edge"

NODE_KINDS = ("project", "subproject", "artifact")
EDGE_KINDS = ("contains", "depends_on", "references", "derives_from")
DECOMPILE_STATUSES = ("todo", "active", "analysed", "done", "blocked", "skipped")

NODE_FIELDS = (
    "codepath_id",
    "kind",
    "name",
    "description",
    "source_node_id",
    "source_ref",
    "source_attrs",
    "source_hash",
    "decompile_status",
    "status_event",
    "note",
    "rank",
    "depth",
    "attrs",
)

EDGE_FIELDS = (
    "id",
    "src_id",
    "dst_id",
    "kind",
    "name",
    "confidence",
    "source_ref",
    "source_attrs",
    "note",
    "attrs",
)

CREATE_NODE_TABLE = f"""
CREATE NODE TABLE IF NOT EXISTS {NODE_TABLE} (
    codepath_id STRING PRIMARY KEY,
    kind STRING,
    name STRING,
    description STRING,
    source_node_id STRING,
    source_ref STRING,
    source_attrs STRING,
    source_hash STRING,
    decompile_status STRING,
    status_event STRING,
    note STRING,
    rank INT64,
    depth INT64,
    attrs MAP(STRING, STRING)
)
"""

CREATE_EDGE_TABLE = f"""
CREATE REL TABLE IF NOT EXISTS {EDGE_TABLE} (
    FROM {NODE_TABLE} TO {NODE_TABLE},
    id STRING,
    kind STRING,
    name STRING,
    confidence DOUBLE,
    source_ref STRING,
    source_attrs STRING,
    note STRING,
    attrs MAP(STRING, STRING)
)
"""
