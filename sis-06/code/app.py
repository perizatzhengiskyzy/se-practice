import json
import sys
from logic import evaluate_loan
from output import format_result


def main() -> None:
    if len(sys.argv) < 2:
        print(
            "Usage: python app.py '<json_payload>' [active_ids_csv] [--fail-storage]"
        )
        sys.exit(1)

    raw_payload = sys.argv[1]
    active_ids = (
        {x.strip() for x in sys.argv[2].split(",") if x.strip()}
        if len(sys.argv) >= 3 and sys.argv[2]
        else set()
    )
    fail_storage = "--fail-storage" in sys.argv

    try:
        payload = json.loads(raw_payload)
    except json.JSONDecodeError:
        payload = raw_payload

    result = evaluate_loan(payload, active_ids, force_storage_error=fail_storage)
    print(format_result(result))


if __name__ == "__main__":
    main()