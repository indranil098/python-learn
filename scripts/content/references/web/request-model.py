def validate_user(payload):
    errors = []

    name = payload.get("name")
    if not isinstance(name, str) or not name.strip():
        errors.append("name is required")

    email = payload.get("email")
    if not isinstance(email, str) or "@" not in email:
        errors.append("email is invalid")
    else:
        domain = email.rsplit("@", 1)[1]
        if "." not in domain.strip("."):
            errors.append("email is invalid")

    age = payload.get("age")
    if isinstance(age, bool) or not isinstance(age, int) or not 13 <= age <= 120:
        errors.append("age must be an integer between 13 and 120")

    return errors
