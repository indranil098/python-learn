def dispatch(routes, method, path):
    handler = routes.get((method, path))
    if handler is not None:
        return handler()
    if any(route_path == path for _, route_path in routes):
        return (405, "")
    return (404, "")
