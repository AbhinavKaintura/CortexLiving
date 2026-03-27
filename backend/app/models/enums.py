from enum import StrEnum


class CallStatus(StrEnum):
    NOT_PICKED = "not_picked"
    PICKED = "picked"


class ConversationState(StrEnum):
    OPEN = "open"
    ESCALATED = "escalated"
    CLOSED = "closed"


class TicketCategory(StrEnum):
    CLEANING = "cleaning"
    MESS_MENU = "mess_menu"
    PLUMBING = "plumbing"
    ELECTRICAL = "electrical"
    OTHER = "other"


class TicketPriority(StrEnum):
    LOW = "low"
    NORMAL = "normal"
    HIGH = "high"


class TicketStatus(StrEnum):
    NEW = "new"
    TRIAGED = "triaged"
    ASSIGNED = "assigned"
    IN_PROGRESS = "in_progress"
    RESOLVED = "resolved"
    CLOSED = "closed"


class MessageDeliveryStatus(StrEnum):
    PENDING = "pending"
    SENT = "sent"
    DELIVERED = "delivered"
    READ = "read"
    FAILED = "failed"
    RECEIVED = "received"
