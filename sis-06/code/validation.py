ALLOWED_ITEMS = {"oscilloscope", "router", "laptop", "multimeter"}


def validate_request(payload: dict) -> tuple[bool, str]:
    if not isinstance(payload, dict):
        return False, "INVALID_FORMAT: payload must be a JSON object"

    req_id = payload.get("request_id")
    item = payload.get("item")
    days = payload.get("days")
    status = payload.get("item_status")

    if not isinstance(req_id, str) or not req_id.strip():
        return False, "INVALID_INPUT: request_id must be a non-empty string"
    if not isinstance(item, str) or item.strip().lower() not in ALLOWED_ITEMS:
        return False, f"INVALID_ITEM: unsupported equipment '{item}'"
    if isinstance(days, bool) or not isinstance(days, int) or days < 1 or days > 7:
        return False, "INVALID_DAYS: days must be an integer between 1 and 7"
    if status not in {"available", "maintenance"}:
        return False, "INVALID_STATUS: item_status must be 'available' or 'maintenance'"

    return True, "OK"