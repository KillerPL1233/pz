from decimal import Decimal, ROUND_HALF_UP
def calculate_overtime_amount(hours, base_hourly, multiplier=1):
    hours = Decimal(str(hours))
    hourly = Decimal(str(base_hourly)) * Decimal(str(multiplier))
    gross = (hours * hourly).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)
    net = gross
    return {'gross': gross, 'net': net}
