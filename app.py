
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)


def calculate(num1, operator, num2):

    if operator == "+":
        return num1 + num2

    elif operator == "-":
        return num1 - num2

    elif operator == "*":
        return num1 * num2

    elif operator == "/":
        if num2 == 0:
            raise ZeroDivisionError("Cannot divide by zero")
        return num1 / num2

    else:
        raise ValueError("Invalid operator")


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/calculate", methods=["POST"])
def calculate_api():
    try:
        data = request.get_json()

        num1 = float(data["num1"])
        operator = data["operator"]
        num2 = float(data["num2"])

        result = calculate(num1, operator, num2)

        return jsonify({"result": result})

    except ZeroDivisionError as error:
        return jsonify({"error": str(error)}), 400

    except (ValueError, TypeError, KeyError):
        return jsonify({"error": "Invalid calculation"}), 400


if __name__ == "__main__":
    app.run(host='0.0.0.0', port=5000, debug=True)
