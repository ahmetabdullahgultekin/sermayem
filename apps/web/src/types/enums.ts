export enum UserRole {
    DOCTOR = "DOCTOR",
    HEAD_DOCTOR = "HEAD_DOCTOR",
    ADMIN = "ADMIN",
}

export enum Title {
    PROF = "Prof. Dr.",
    ASSOC = "Doç. Dr.",
    DR = "Dr.",
    EXPERT = "Uzm. Dr.",
    RESIDENT = "Arş. Gör.",
}

export enum DeductionType {
    PERCENTAGE = "PERCENTAGE",
    FIXED_AMOUNT = "FIXED_AMOUNT"
}

export enum DeductionFrequency {
    DAILY = "DAILY",
    MONTHLY = "MONTHLY",
    YEARLY = "YEARLY"
}

export enum ShiftSelectionMode {
    SINGLE = "SINGLE",
    MULTIPLE = "MULTIPLE"
}

export enum CalculationPeriod {
    DAILY = "DAILY",
    WEEKLY = "WEEKLY",
    MONTHLY = "MONTHLY",
    YEARLY = "YEARLY"
}

export enum RequestStatus {
    PENDING = "PENDING",
    APPROVED = "APPROVED",
    REJECTED = "REJECTED",
    CANCELLED = "CANCELLED"
}
