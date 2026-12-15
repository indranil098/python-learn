def top_n(scores: dict[str, int], n: int) -> list[tuple[str, int]]:
    return sorted(scores.items(), key=lambda pair: -pair[1])[:n]
