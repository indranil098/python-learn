from typing import Any


def deep_get(data: dict, path: list[str], default: Any = None) -> Any:
    if not path:
        return default
    current: Any = data
    for key in path:
        if not isinstance(current, dict) or key not in current:
            return default
        current = current[key]
    return current
