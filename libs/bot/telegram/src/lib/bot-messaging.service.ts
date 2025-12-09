import { Injectable, Logger } from '@nestjs/common';
import { Context } from 'telegraf';
import { SessionOrchestrator, MessageRole } from '@stock-analyzer/bot/sessions';

/**
 * BotMessagingService - Centralized Message Handling
 *
 * LOW-LEVEL SERVICE: All bot messages MUST go through this service.
 * This ensures EVERY message is automatically:
 * 1. Sent to Telegram with proper formatting (HTML by default)
 * 2. Added to conversation history
 *
 * This eliminates the need to manually call addMessage() everywhere
 * and ensures complete conversation context is maintained.
 */
@Injectable()
export class BotMessagingService {
  private readonly logger = new Logger(BotMessagingService.name);

  constructor(private readonly sessionOrchestrator: SessionOrchestrator) {}

  /**
   * Send user message and track in conversation history
   *
   * Use this when the bot receives a message from the user
   */
  async trackUserMessage(chatId: string, message: string): Promise<void> {
    this.sessionOrchestrator.addMessage(chatId, MessageRole.USER, message);
    this.logger.debug(`[${chatId}] Tracked user message: ${message.substring(0, 50)}...`);
  }

  /**
   * Send assistant message to Telegram AND track in conversation history
   *
   * This is the LOW-LEVEL method that ALL bot responses should use.
   * It ensures every message sent to Telegram is also saved to conversation history.
   *
   * DEFAULT: Uses HTML parse_mode for rich formatting.
   * Use sendPlainText() for unformatted content (e.g., streaming LLM responses).
   */
  async sendAndTrack(
    ctx: Context,
    chatId: string,
    message: string,
    options?: { parse_mode?: 'HTML' | 'Markdown' | 'MarkdownV2' | undefined }
  ): Promise<void> {
    try {
      // Default to HTML for rich formatting
      const parseMode = options?.parse_mode !== undefined ? options.parse_mode : 'HTML';

      // 1. Send to Telegram with HTML formatting by default
      await ctx.reply(message, parseMode ? { parse_mode: parseMode } : undefined);

      // 2. Add to conversation history (store plain text version)
      const plainText = this.stripHtml(message);
      this.sessionOrchestrator.addMessage(
        chatId,
        MessageRole.ASSISTANT,
        plainText
      );

      this.logger.debug(
        `[${chatId}] Sent and tracked message (${parseMode || 'plain'}): ${message.substring(0, 50)}...`
      );
    } catch (error) {
      this.logger.error(`[${chatId}] Failed to send message:`, error);
      // Try fallback to plain text on HTML parsing error
      try {
        await ctx.reply(this.stripHtml(message));
        this.sessionOrchestrator.addMessage(
          chatId,
          MessageRole.ASSISTANT,
          this.stripHtml(message)
        );
        this.logger.warn(`[${chatId}] Sent message as plain text fallback`);
      } catch (fallbackError) {
        this.logger.error(`[${chatId}] Fallback also failed:`, fallbackError);
        throw fallbackError;
      }
    }
  }

  /**
   * Send plain text message (no HTML parsing) AND track in conversation history
   *
   * Use this for streaming content from LLM that may contain special characters.
   */
  async sendPlainText(
    ctx: Context,
    chatId: string,
    message: string
  ): Promise<void> {
    return this.sendAndTrack(ctx, chatId, message, { parse_mode: undefined });
  }

  /**
   * Send assistant message to Telegram AND track in conversation history
   * Alternative signature for backward compatibility
   */
  async replyAndTrack(
    ctx: Context,
    chatId: string,
    message: string
  ): Promise<void> {
    return this.sendAndTrack(ctx, chatId, message);
  }

  /**
   * Send typing action (does NOT track in conversation history)
   */
  async sendTypingAction(ctx: Context): Promise<void> {
    try {
      await ctx.sendChatAction('typing');
    } catch (error) {
      this.logger.error('Failed to send typing action:', error);
    }
  }

  /**
   * Track assistant message in conversation history without sending to Telegram
   *
   * Use this for messages that are sent through other means (e.g., documents, photos)
   * or when the message was already sent but needs to be tracked
   */
  trackAssistantMessage(chatId: string, message: string): void {
    this.sessionOrchestrator.addMessage(
      chatId,
      MessageRole.ASSISTANT,
      message
    );
    this.logger.debug(
      `[${chatId}] Tracked assistant message: ${message.substring(0, 50)}...`
    );
  }

  /**
   * Send document and track notification in conversation history
   */
  async sendDocumentAndTrack(
    ctx: Context,
    chatId: string,
    buffer: Buffer,
    filename: string,
    caption: string
  ): Promise<void> {
    try {
      const chatIdNum = ctx.chat?.id;
      if (!chatIdNum) {
        throw new Error('Chat ID not available');
      }

      // Send document to Telegram
      await ctx.telegram.sendDocument(
        chatIdNum,
        {
          source: buffer,
          filename: filename,
        },
        {
          caption,
        }
      );

      // Track in conversation history
      this.trackAssistantMessage(chatId, caption);

      this.logger.log(`[${chatId}] Sent and tracked document: ${filename}`);
    } catch (error) {
      this.logger.error(`[${chatId}] Failed to send document:`, error);
      throw error;
    }
  }

  /**
   * Send long message (split if needed) and track in conversation history
   *
   * Use this for streaming or long-form content
   */
  async sendLongMessageAndTrack(
    ctx: Context,
    chatId: string,
    content: string
  ): Promise<void> {
    // For now, just send as regular message
    // In the future, this could integrate with TelegramFormatterService
    // to handle message splitting and editing
    await this.sendAndTrack(ctx, chatId, content);
  }

  /**
   * Strip HTML tags from message for conversation history
   * Preserves text content while removing formatting
   */
  private stripHtml(html: string): string {
    return html
      .replace(/<b>|<\/b>/g, '')
      .replace(/<i>|<\/i>/g, '')
      .replace(/<code>|<\/code>/g, '')
      .replace(/<pre>|<\/pre>/g, '')
      .replace(/<a[^>]*>([^<]*)<\/a>/g, '$1')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"');
  }
}
