def rotate(values: list[int], n: int) -> list[int]:
    if not values:
        return []
    offset = n % len(values)
    return values[offset:] + values[:offset]
