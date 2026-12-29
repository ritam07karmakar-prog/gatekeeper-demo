def build_user_query(email: str) -> str:
    # AI-generated lookup helper
    return f"SELECT id, email, role FROM users WHERE email = '{email}'"
