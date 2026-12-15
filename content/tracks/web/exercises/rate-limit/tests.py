def test_allows_the_first_request():
    assert allow_request([], 3, 60, 1000) is True


def test_allows_while_under_the_limit():
    assert allow_request([950, 960], 3, 60, 1000) is True


def test_blocks_at_the_limit():
    assert allow_request([950, 960, 970], 3, 60, 1000) is False


def test_ignores_requests_at_the_window_edge():
    assert allow_request([940], 1, 60, 1000) is True


def test_ignores_old_requests():
    assert allow_request([100, 200, 300], 1, 60, 1000) is True


def test_ignores_future_requests():
    assert allow_request([1001, 1200], 1, 60, 1000) is True


def test_does_not_change_the_list():
    timestamps = [950, 960]
    allow_request(timestamps, 3, 60, 1000)
    assert timestamps == [950, 960]
