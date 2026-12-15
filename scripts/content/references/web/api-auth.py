def bearer_status(header, expected):
    if not header:
        return 401
    parts = header.split(None, 1)
    if len(parts) != 2 or parts[0].lower() != "bearer":
        return 401
    return 200 if parts[1] == expected else 401
