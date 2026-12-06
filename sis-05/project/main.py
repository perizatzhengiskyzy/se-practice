"""CLI entry point for the Expense Splitter."""

from splitter import calculate_shares, export_summary


def run_demo():
    participants = ["Alice", "Bob", "Charlie"]
    shares = calculate_shares(120.0, participants, mode="equal")
    path = export_summary("demo_summary.txt", "Team Lunch", shares)
    print("Calculated shares:", shares)
    print("Saved summary to:", path)


if __name__ == "__main__":
    run_demo()