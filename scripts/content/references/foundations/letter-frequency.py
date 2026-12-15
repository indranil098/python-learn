def letter_counts(text: str) -> dict[str, int]:
    counts: dict[str, int] = {}
    for character in text.lower():
        if character.isalpha():
            counts[character] = counts.get(character, 0) + 1
    return counts
