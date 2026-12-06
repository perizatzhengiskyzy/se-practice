import unittest
from splitter import calculate_shares


class TestSplitterBaseline(unittest.TestCase):
    def test_equal_split(self):
        result = calculate_shares(90.0, ["Alice", "Bob", "Charlie"], mode="equal")
        self.assertEqual(result, {"Alice": 30.0, "Bob": 30.0, "Charlie": 30.0})

    def test_weighted_split(self):
        result = calculate_shares(100.0, ["Alice", "Bob"], mode="weighted", weights_expr="[1, 3]")
        self.assertEqual(result, {"Alice": 25.0, "Bob": 75.0})

    def test_empty_participants_raises(self):
        with self.assertRaises(ValueError):
            calculate_shares(50.0, [], mode="equal")


if __name__ == "__main__":
    unittest.main()