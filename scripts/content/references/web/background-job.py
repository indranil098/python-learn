def run_with_retries(action, attempts):
    if attempts < 1:
        raise ValueError("attempts must be at least 1")
    last_error = None
    for attempt in range(1, attempts + 1):
        try:
            return (True, action(), attempt)
        except Exception as error:
            last_error = error
    return (False, last_error, attempts)
