def test_accepts_the_expected_token():
    assert bearer_status("Bearer s3cret", "s3cret") == 200


def test_scheme_is_case_insensitive():
    assert bearer_status("bearer s3cret", "s3cret") == 200
    assert bearer_status("BEARER s3cret", "s3cret") == 200


def test_token_is_case_sensitive():
    assert bearer_status("Bearer S3cret", "s3cret") == 401


def test_rejects_a_wrong_token():
    assert bearer_status("Bearer nope", "s3cret") == 401


def test_rejects_a_missing_header():
    assert bearer_status(None, "s3cret") == 401
    assert bearer_status("", "s3cret") == 401


def test_rejects_another_scheme():
    assert bearer_status("Basic s3cret", "s3cret") == 401


def test_rejects_a_header_without_a_token():
    assert bearer_status("Bearer", "s3cret") == 401
