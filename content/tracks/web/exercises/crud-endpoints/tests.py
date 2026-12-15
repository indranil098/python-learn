def routes():
    return {
        ("GET", "/health"): lambda: (200, "ok"),
        ("GET", "/users"): lambda: (200, "list"),
        ("POST", "/users"): lambda: (201, "created"),
    }


def test_calls_the_matching_handler():
    assert dispatch(routes(), "GET", "/health") == (200, "ok")
    assert dispatch(routes(), "POST", "/users") == (201, "created")


def test_wrong_method_is_405():
    assert dispatch(routes(), "DELETE", "/users") == (405, "")


def test_wrong_method_on_a_single_route_is_405():
    assert dispatch(routes(), "POST", "/health") == (405, "")


def test_unknown_path_is_404():
    assert dispatch(routes(), "GET", "/missing") == (404, "")


def test_matching_is_case_sensitive():
    assert dispatch(routes(), "get", "/health") == (405, "")
    assert dispatch(routes(), "GET", "/Health") == (404, "")
