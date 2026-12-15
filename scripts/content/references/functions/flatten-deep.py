def flatten_deep(items: list) -> list:
    flat = []
    for item in items:
        if isinstance(item, list):
            flat.extend(flatten_deep(item))
        else:
            flat.append(item)
    return flat
