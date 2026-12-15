def describe_temperature(celsius: float) -> str:
    if celsius <= 0:
        return "freezing"
    if celsius <= 10:
        return "cold"
    if celsius <= 20:
        return "mild"
    if celsius <= 30:
        return "warm"
    return "hot"
