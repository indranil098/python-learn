def is_palindrome(text: str) -> bool:
    letters = [character.lower() for character in text if character.isalnum()]
    return letters == letters[::-1]
