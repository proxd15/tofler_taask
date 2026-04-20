from flask import Flask, jsonify , request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

company_data = [
    {"id": 1, "name":"Apple2 Inc."},
    {"id": 6, "name":"Appify Inc."},
    {"id": 7, "name":"Appletc."},
    {"id": 8, "name":"Apple Inc."},
    {"id": 2, "name":"Microsoft Corporation"},
    {"id": 3, "name":"Amazon.com, Inc."},
    {"id": 4, "name":"Alphabet Inc."},
    {"id": 5, "name":"Facebook, Inc."}
]

@app.route('/api/search', methods=['GET'])
def get_companies():

    query = request.args.get('query', '').lower()

    if not query:
        return jsonify([])
    
    results = [
        c for c in company_data
        if query in c['name'].lower()
    ]

    return jsonify(results)


if __name__ == '__main__':
    app.run(debug=True)

