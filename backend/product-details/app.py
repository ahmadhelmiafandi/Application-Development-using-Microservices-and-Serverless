from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Sample data
products = [
    {"id": 1, "name": "Toyota Camry", "description": "Reliable mid-size sedan with great fuel efficiency."},
    {"id": 2, "name": "Honda Civic", "description": "Compact car known for its longevity and performance."},
    {"id": 3, "name": "Ford F-150", "description": "The best-selling pickup truck in America."},
    {"id": 4, "name": "Tesla Model 3", "description": "All-electric sedan with cutting-edge technology."},
    {"id": 5, "name": "BMW X5", "description": "Luxury SUV with dynamic handling and premium interior."}
]

@app.route('/products', methods=['GET'])
def get_products():
    return jsonify(products)

@app.route('/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    product = next((p for p in products if p['id'] == product_id), None)
    if product:
        return jsonify(product)
    return jsonify({"error": "Product not found"}), 404

if __name__ == '__main__':
    app.run(port=5001, debug=True)
