def test_accepts_a_valid_payload():
    assert validate_user({"name": "Ada", "email": "ada@example.com", "age": 36}) == []


def test_ignores_unknown_keys():
    payload = {"name": "Ada", "email": "ada@example.com", "age": 36, "admin": True}
    assert validate_user(payload) == []


def test_requires_a_name():
    assert validate_user({"email": "ada@example.com", "age": 36}) == [
        "name is required"
    ]


def test_rejects_an_empty_name():
    assert validate_user({"name": "", "email": "ada@example.com", "age": 36}) == [
        "name is required"
    ]


def test_rejects_a_bad_email():
    assert validate_user({"name": "Ada", "email": "ada", "age": 36}) == [
        "email is invalid"
    ]


def test_rejects_an_email_without_a_domain_dot():
    assert validate_user({"name": "Ada", "email": "ada@example", "age": 36}) == [
        "email is invalid"
    ]


def test_rejects_an_age_out_of_range():
    assert validate_user({"name": "Ada", "email": "ada@example.com", "age": 12}) == [
        "age must be an integer between 13 and 120"
    ]


def test_rejects_a_boolean_age():
    assert validate_user({"name": "Ada", "email": "ada@example.com", "age": True}) == [
        "age must be an integer between 13 and 120"
    ]


def test_reports_every_problem_in_field_order():
    assert validate_user({"email": "nope"}) == [
        "name is required",
        "email is invalid",
        "age must be an integer between 13 and 120",
    ]
