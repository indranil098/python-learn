def first_word(sentence: str) -> str:
    words = sentence.split()
    return words[0] if words else ""
