def apply_transaction(state, operations):
    result = dict(state)
    for key, value in operations:
        if value is None:
            raise ValueError(f"cannot write None to {key!r}")
        result[key] = value
    return result
