import json


def format_result(result: dict) -> str:
    return json.dumps(result, ensure_ascii=False, indent=2)


def save_audit_log(filepath: str, result: dict) -> tuple[bool, str]:
    try:
        with open(filepath, "a", encoding="utf-8") as f:
            f.write(json.dumps(result, ensure_ascii=False) + "\n")
        return True, "LOGGED"
    except OSError as exc:
        return False, f"LOG_WRITE_ERROR: {exc}"