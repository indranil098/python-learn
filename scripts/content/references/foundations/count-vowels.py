def count_vowels(text: str) -> int:
    return sum(1 for character in text.lower() if character in "aeiou")
