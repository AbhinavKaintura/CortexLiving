from sqlalchemy import Enum, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base, TimestampMixin
from app.models.enums import ConversationState, MessageDeliveryStatus


class Conversation(Base, TimestampMixin):
    __tablename__ = "conversations"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    customer_phone: Mapped[str] = mapped_column(String(32), index=True, nullable=False)
    language: Mapped[str] = mapped_column(String(8), default="en", nullable=False)
    state: Mapped[ConversationState] = mapped_column(Enum(ConversationState), default=ConversationState.OPEN, nullable=False)
    source_call_id: Mapped[str | None] = mapped_column(String(128), unique=True, nullable=True)
    summary: Mapped[str | None] = mapped_column(Text, nullable=True)


class ConversationMessage(Base, TimestampMixin):
    __tablename__ = "conversation_messages"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    conversation_id: Mapped[int] = mapped_column(Integer, index=True, nullable=False)
    direction: Mapped[str] = mapped_column(String(16), nullable=False)
    message_type: Mapped[str] = mapped_column(String(32), default="text", nullable=False)
    body: Mapped[str] = mapped_column(Text, nullable=False)
    provider_message_id: Mapped[str | None] = mapped_column(String(128), index=True, nullable=True)
    delivery_status: Mapped[MessageDeliveryStatus] = mapped_column(
        Enum(MessageDeliveryStatus),
        default=MessageDeliveryStatus.PENDING,
        nullable=False,
    )
