from validation import validate_request


def evaluate_loan(
    payload: dict, active_ids: set[str], force_storage_error: bool = False
) -> dict:
    req_id_raw = payload.get("request_id") if isinstance(payload, dict) else None
    req_id_clean = req_id_raw.strip() if isinstance(req_id_raw, str) else req_id_raw

    if force_storage_error:
        return {
            "request_id": req_id_clean,
            "decision": "ERROR",
            "reason": "STORAGE_FAILURE: inventory registry unavailable",
        }

    is_valid, message = validate_request(payload)
    if not is_valid:
        return {
            "request_id": req_id_clean,
            "decision": "REJECTED",
            "reason": message,
        }

    if req_id_clean in active_ids:
        return {
            "request_id": req_id_clean,
            "decision": "REJECTED",
            "reason": "DUPLICATE_REQUEST: request_id already active",
        }

    if payload["item_status"] == "maintenance":
        return {
            "request_id": req_id_clean,
            "decision": "REJECTED",
            "reason": "UNAVAILABLE: item is under maintenance",
        }

    normalized_item = payload["item"].strip().lower()
    active_ids.add(req_id_clean)
    return {
        "request_id": req_id_clean,
        "decision": "APPROVED",
        "reason": f"Approved {normalized_item} for {payload['days']} day(s)",
    }