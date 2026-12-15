def test_decodes_plus_as_space():
    assert parse_query("q=hello+world") == {"q": ["hello world"]}


def test_decodes_percent_escapes():
    assert parse_query("path=%2Fdocs%2Fstart") == {"path": ["/docs/start"]}


def test_keeps_repeated_keys_in_order():
    assert parse_query("tag=a&tag=b&tag=c") == {"tag": ["a", "b", "c"]}


def test_keeps_mixed_keys_in_order():
    assert parse_query("page=2&sort=name&page=3") == {
        "page": ["2", "3"],
        "sort": ["name"],
    }


def test_bare_key_gets_an_empty_value():
    assert parse_query("debug") == {"debug": [""]}


def test_empty_query():
    assert parse_query("") == {}
