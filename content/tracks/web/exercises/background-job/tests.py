def test_succeeds_on_the_first_try():
    assert run_with_retries(lambda: 7, 3) == (True, 7, 1)


def test_retries_until_success():
    calls = []

    def flaky():
        calls.append(1)
        if len(calls) < 3:
            raise RuntimeError("not yet")
        return "ok"

    assert run_with_retries(flaky, 3) == (True, "ok", 3)


def test_returns_the_last_error_after_exhausting_attempts():
    calls = []

    def always_fails():
        calls.append(1)
        raise RuntimeError(f"failure {len(calls)}")

    ok, error, tries = run_with_retries(always_fails, 3)
    assert ok is False
    assert isinstance(error, RuntimeError)
    assert str(error) == "failure 3"
    assert tries == 3
    assert len(calls) == 3


def test_stops_at_the_attempt_limit():
    calls = []

    def always_fails():
        calls.append(1)
        raise ValueError("nope")

    run_with_retries(always_fails, 1)
    assert len(calls) == 1


def test_rejects_a_zero_attempt_limit():
    try:
        run_with_retries(lambda: 1, 0)
    except ValueError:
        return
    raise AssertionError("expected ValueError")


def test_does_not_catch_base_exceptions():
    def interrupted():
        raise KeyboardInterrupt

    try:
        run_with_retries(interrupted, 3)
    except KeyboardInterrupt:
        return
    raise AssertionError("KeyboardInterrupt should propagate")
