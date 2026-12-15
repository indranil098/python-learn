def test_builds_a_statement_and_params():
    sql, params = insert_sql("users", {"name": "Ada", "age": 36})
    assert sql == "INSERT INTO users (name, age) VALUES (?, ?)"
    assert params == ("Ada", 36)


def test_keeps_column_order():
    sql, params = insert_sql("events", {"kind": "login", "user": "ada"})
    assert sql == "INSERT INTO events (kind, user) VALUES (?, ?)"
    assert params == ("login", "ada")


def test_single_column():
    sql, params = insert_sql("flags", {"enabled": True})
    assert sql == "INSERT INTO flags (enabled) VALUES (?)"
    assert params == (True,)


def test_values_are_never_inlined():
    sql, params = insert_sql("users", {"name": "'; DROP TABLE users; --"})
    assert sql == "INSERT INTO users (name) VALUES (?)"
    assert params == ("'; DROP TABLE users; --",)


def test_rejects_an_empty_row():
    try:
        insert_sql("users", {})
    except ValueError:
        return
    raise AssertionError("expected ValueError")


def test_rejects_an_unsafe_table_name():
    try:
        insert_sql("users; DROP TABLE users", {"name": "Ada"})
    except ValueError:
        return
    raise AssertionError("expected ValueError")


def test_rejects_an_unsafe_column_name():
    try:
        insert_sql("users", {"name); DROP TABLE users; --": "Ada"})
    except ValueError:
        return
    raise AssertionError("expected ValueError")
