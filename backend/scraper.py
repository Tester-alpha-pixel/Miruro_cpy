import requests
import json

def get_graphql_data(query):
    """
    Sends a GraphQL query to the specified endpoint and returns the data.
    """
    url = "https://graphql.anilist.co/"
    headers = {
        "Content-Type": "application/json",
        "Accept": "application/json",
    }
    response = requests.post(url, headers=headers, json={"query": query})
    response.raise_for_status()
    return response.json()

if __name__ == "__main__":
    # A public query that doesn't require authentication
    test_query = """
    query {
      Media(id: 1) {
        id
        title {
          romaji
          english
          native
        }
      }
    }
    """
    try:
        data = get_graphql_data(test_query)
        print(json.dumps(data, indent=2))
    except requests.exceptions.RequestException as e:
        print(f"An error occurred: {e}")
