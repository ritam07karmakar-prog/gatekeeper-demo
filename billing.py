def calculate_credit(plan_cents: int, used_days: int, active_cycle_days: int) -> int:
    daily_rate = plan_cents / active_cycle_days
    remaining_days = max(0, active_cycle_days - used_days)
    return int(daily_rate * remaining_days)
