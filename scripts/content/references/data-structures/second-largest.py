def second_largest(numbers: list[int]) -> int | None:
    unique = sorted(set(numbers), reverse=True)
    return unique[1] if len(unique) > 1 else None
