def test_returns_a_new_mapping():
    state = {"a": 1}
    result = apply_transaction(state, [("b", 2)])
    assert result == {"a": 1, "b": 2}
    assert state == {"a": 1}


def test_applies_operations_in_order():
    state = {"a": 1}
    result = apply_transaction(state, [("a", 2), ("a", 3)])
    assert result == {"a": 3}


def test_last_write_for_a_new_key_wins():
    result = apply_transaction({}, [("visits", 1), ("visits", 2)])
    assert result == {"visits": 2}


def test_empty_batch_returns_a_copy():
    state = {"a": 1}
    result = apply_transaction(state, [])
    assert result == {"a": 1}
    assert result is not state


def test_failed_write_raises_and_changes_nothing():
    state = {"a": 1}
    try:
        apply_transaction(state, [("b", 2), ("c", None)])
    except ValueError:
        pass
    else:
        raise AssertionError("expected ValueError")
    assert state == {"a": 1}
