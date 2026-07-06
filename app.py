from flask import Flask, jsonify, render_template, request
from password_generator import PasswordGenerationError, generate_password

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/generate", methods=["POST"])
def generate():
    data = request.get_json(silent=True) or {}

    try:
        result = generate_password(data)
        return jsonify({
            "success": True,
            "password": result["password"],
            "score": result["score"],
            "strength": result["strength"],
            "entropy": result["entropy"],
            "details": result["details"]
        })
    except PasswordGenerationError as error:
        return jsonify({
            "success": False,
            "message": str(error)
        }), 400


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
