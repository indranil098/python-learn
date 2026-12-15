def unique_in_order(values: list) -> list:
    result = []
    for value in values:
        if not result or result[-1] != value:
            result.append(value)
    return result
