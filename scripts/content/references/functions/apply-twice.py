from collections.abc import Callable


def apply_twice(function: Callable[[int], int], value: int) -> int:
    return function(function(value))
