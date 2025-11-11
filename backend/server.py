from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

@app.route('/api/graphql', methods=['POST'])
def graphql_proxy():
    try:
        data = request.get_json()
        query = data.get('query')
        variables = data.get('variables', {})

        response = requests.post(
            'https://graphql.anilist.co/',
            json={'query': query, 'variables': variables}
        )
        response.raise_for_status()
        return jsonify(response.json())
    except requests.exceptions.RequestException as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(port=5000)
