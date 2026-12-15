def allow_request(timestamps, limit, window, now):
    recent = [stamp for stamp in timestamps if now - window < stamp <= now]
    return len(recent) < limit
