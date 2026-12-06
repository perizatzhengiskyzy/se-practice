import os
import tempfile
import unittest
from splitter import calculate_shares, export_summary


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

    def test_R1_blocks_arbitrary_code_in_weights_expr(self):
        payload = "__import__('os').getcwd() and [1, 1]"
        with self.assertRaises(ValueError):
            calculate_shares(100.0, ["Alice", "Bob"], mode="weighted", weights_expr=payload)

    def test_R2_blocks_path_traversal_on_export(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            out_dir = os.path.join(tmpdir, "exports")
            with self.assertRaises(ValueError):
                export_summary("../escape.txt", "Test", {"Alice": 10.0}, output_dir=out_dir)


if __name__ == "__main__":
    unittest.main()