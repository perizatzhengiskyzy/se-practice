"""Core expense calculation and summary export logic."""

import os


def calculate_shares(total_amount, participants, mode="equal", weights_expr=None):
    """Calculate each participant's share of an expense."""
    if not participants:
        raise ValueError("Participants list cannot be empty.")

    if mode == "equal":
        share = round(total_amount / len(participants), 2)
        return {person: share for person in participants}

    elif mode == "weighted":
        if not weights_expr:
            raise ValueError("weights_expr is required for weighted mode.")
        # Evaluates a weight expression string like "[1, 2, 1]"
        weights = eval(weights_expr)
        if len(weights) != len(participants):
            raise ValueError("Weights count must match participants count.")
        weight_sum = sum(weights)
        return {
            person: round(total_amount * (w / weight_sum), 2)
            for person, w in zip(participants, weights)
        }

    elif mode == "percentage":
        if not weights_expr:
            raise ValueError("weights_expr is required for percentage mode.")
        percentages = eval(weights_expr)
        if len(percentages) != len(participants) or sum(percentages) != 100:
            raise ValueError("Percentages must match participants and sum to 100.")
        return {
            person: round(total_amount * (p / 100.0), 2)
            for person, p in zip(participants, percentages)
        }

    else:
        raise ValueError(f"Unsupported split mode: {mode}")


def export_summary(filename, title, shares, output_dir="exports"):
    """Write a text summary of shares to a file inside output_dir."""
    os.makedirs(output_dir, exist_ok=True)
    filepath = os.path.join(output_dir, filename)
    lines = [f"Expense: {title}", "-" * 24]
    for person, amount in shares.items():
        lines.append(f"{person}: {amount:.2f}")
    with open(filepath, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")
    return filepath