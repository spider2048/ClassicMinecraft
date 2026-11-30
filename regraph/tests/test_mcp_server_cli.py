import subprocess
import sys

from regraph.mcp_server import build_parser


def test_mcp_server_parser_exposes_startup_flags():
    args = build_parser().parse_args(
        [
            "--db",
            "custom.lbdb",
            "--in-memory",
            "--transport",
            "http",
            "--host",
            "127.0.0.1",
            "--port",
            "8765",
        ]
    )
    assert args.db == "custom.lbdb"
    assert args.in_memory is True
    assert args.transport == "http"
    assert args.host == "127.0.0.1"
    assert args.port == 8765


def test_mcp_server_module_help():
    result = subprocess.run(
        [sys.executable, "-m", "regraph.mcp_server", "--help"],
        capture_output=True,
        text=True,
        timeout=30,
    )
    assert result.returncode == 0
    assert "--db" in result.stdout
    assert "--in-memory" in result.stdout
    assert "--transport" in result.stdout
