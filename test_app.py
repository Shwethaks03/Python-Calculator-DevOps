
import unittest

from app import calculate


class TestCalculator(unittest.TestCase):

    def test_addition(self):
        self.assertEqual(calculate(10, "+", 20), 30)

    def test_subtraction(self):
        self.assertEqual(calculate(20, "-", 10), 10)

    def test_multiplication(self):
        self.assertEqual(calculate(5, "*", 4), 20)

    def test_division(self):
        self.assertEqual(calculate(20, "/", 5), 4)

    def test_division_by_zero(self):
        with self.assertRaises(ZeroDivisionError):
            calculate(10, "/", 0)

    def test_invalid_operator(self):
        with self.assertRaises(ValueError):
            calculate(10, "%", 5)


if __name__ == "__main__":
    unittest.main()
