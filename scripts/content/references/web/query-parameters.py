from urllib.parse import parse_qs


def parse_query(query):
    return parse_qs(query, keep_blank_values=True)
