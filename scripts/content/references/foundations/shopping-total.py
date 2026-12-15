def basket_total(items: list[tuple[str, float, int]]) -> float:
    return sum(price * quantity for _, price, quantity in items)
