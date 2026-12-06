"""Core expense calculation and summary export logic."""

from abc import ABC, abstractmethod
import json
import os


def _parse_numeric_list(weights_expr):
    """Safely parse a JSON array of positive numbers without eval()."""
    if not isinstance(weights_expr, str) or not weights_expr.strip():
        raise ValueError("weights_expr must be a non-empty JSON list string.")
    try:
        values = json.loads(weights_expr)
    except json.JSONDecodeError as exc:
        raise ValueError("weights_expr must be valid JSON array of numbers.") from exc
    if not isinstance(values, list) or not all(
        isinstance(x, (int, float)) and not isinstance(x, bool) and x > 0 for x in values
    ):
        raise ValueError("weights_expr must contain only positive numbers.")
    return values


class SplitStrategy(ABC):
    """Strategy interface for computing participant shares."""

    @abstractmethod
    def split(self, total_amount, participants, weights_expr=None):
        """Return a mapping of participant name to rounded share."""


class EqualSplitStrategy(SplitStrategy):
    """Splits total_amount equally across all participants."""

    def split(self, total_amount, participants, weights_expr=None):
        share = round(total_amount / len(participants), 2)
        return {person: share for person in participants}


class WeightedSplitStrategy(SplitStrategy):
    """Splits total_amount proportionally using numeric weights."""

    def split(self, total_amount, participants, weights_expr=None):
        weights = _parse_numeric_list(weights_expr)
        if len(weights) != len(participants):
            raise ValueError("Weights count must match participants count.")
        weight_sum = sum(weights)
        return {
            person: round(total_amount * (w / weight_sum), 2)
            for person, w in zip(participants, weights)
        }


class PercentageSplitStrategy(SplitStrategy):
    """Splits total_amount according to explicit percentages summing to 100."""

    def split(self, total_amount, participants, weights_expr=None):
        percentages = _parse_numeric_list(weights_expr)
        if len(percentages) != len(participants) or sum(percentages) != 100:
            raise ValueError("Percentages must match participants and sum to 100.")
        return {
            person: round(total_amount * (p / 100.0), 2)
            for person, p in zip(participants, percentages)
        }


STRATEGIES = {
    "equal": EqualSplitStrategy(),
    "weighted": WeightedSplitStrategy(),
    "percentage": PercentageSplitStrategy(),
}


def calculate_shares(total_amount, participants, mode="equal", weights_expr=None):
    """Calculate each participant's share of an expense using a split strategy."""
    if not participants:
        raise ValueError("Participants list cannot be empty.")
    strategy = STRATEGIES.get(mode)
    if strategy is None:
        raise ValueError(f"Unsupported split mode: {mode}")
    return strategy.split(total_amount, participants, weights_expr=weights_expr)


def export_summary(filename, title, shares, output_dir="exports"):
    """Write a text summary of shares to a file inside output_dir."""
    if not filename or os.path.basename(filename) != filename:
        raise ValueError("Invalid filename: path separators are not allowed.")
    base_dir = os.path.abspath(output_dir)
    os.makedirs(base_dir, exist_ok=True)
    filepath = os.path.abspath(os.path.join(base_dir, filename))
    if os.path.commonpath([base_dir, filepath]) != base_dir:
        raise ValueError("Resolved path escapes output_dir.")
    lines = [f"Expense: {title}", "-" * 24]
    for person, amount in shares.items():
        lines.append(f"{person}: {amount:.2f}")
    with open(filepath, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")
    return filepath