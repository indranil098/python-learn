import re

IDENTIFIER = re.compile(r"[A-Za-z_][A-Za-z0-9_]*")


def insert_sql(table, row):
    if not row:
        raise ValueError("row must not be empty")
    if not IDENTIFIER.fullmatch(table):
        raise ValueError(f"unsafe table name: {table!r}")
    columns = list(row)
    for column in columns:
        if not IDENTIFIER.fullmatch(column):
            raise ValueError(f"unsafe column name: {column!r}")
    placeholders = ", ".join("?" for _ in columns)
    sql = f"INSERT INTO {table} ({', '.join(columns)}) VALUES ({placeholders})"
    return sql, tuple(row[column] for column in columns)
