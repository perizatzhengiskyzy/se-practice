# Lab Equipment Loan Checker (Code-Based)

Evaluates student equipment loan requests against catalog rules, loan duration bounds (`1–7` days), duplicate request IDs, and storage availability.

## Build and Run

Requires Python 3.10+ (standard library only, no installation needed):

```text
cd sis-06/code
python app.py '{"request_id": "REQ-101", "item": "oscilloscope", "days": 3, "item_status": "available"}'
python app.py '{"request_id": "REQ-101", "item": "oscilloscope", "days": 3, "item_status": "available"}' "REQ-101"
python app.py '{"request_id": "REQ-108", "item": "router", "days": 2, "item_status": "available"}' "" --fail-storage
```