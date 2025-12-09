import { Injectable, Logger } from '@nestjs/common';
import { Context } from 'telegraf';

/**
 * TelegramFormatterService - Telegram-Specific Message Formatting
 *
 * SINGLE RESPONSIBILITY: Format and send streaming LLM content to Telegram
 *
 * Design Decision:
 * - Static bot messages use HTML formatting (via BotMessagingService)
 * - Streaming LLM content is sent as PLAIN TEXT for reliability
 * - MarkdownV2 conversion is complex and error-prone, so we skip it
 *
 * Handles:
 * - Message splitting (4000 char limit)
 * - Basic markdown stripping for cleaner display
 * - Safe message sending
 */
@Injectable()
export class TelegramFormatterService {
  private readonly logger = new Logger(TelegramFormatterService.name);
  private readonly MAX_LENGTH = 4000;

  /**
   * Send long messages by splitting them if they exceed Telegram's 4096 character limit
   *
   * Note: Streaming content is always sent as plain text for reliability.
   * Static bot messages use HTML formatting via BotMessagingService.
   */
  async sendLongMessage(ctx: Context, content: string): Promise<void> {
    this.logger.debug(`sendLongMessage called - content length: ${content.length}`);

    try {
      // Clean the content for plain text display
      const cleanContent = this.cleanMarkdown(content);

      if (cleanContent.length <= this.MAX_LENGTH) {
        await ctx.reply(cleanContent);
        return;
      }

      // Split into chunks and send
      const chunks = this.splitIntoChunks(cleanContent, this.MAX_LENGTH);
      for (const chunk of chunks) {
        await ctx.reply(chunk);
      }
    } catch (error) {
      this.logger.error('Failed to send message:', error);
      // Final fallback: try raw content
      try {
        if (content.length <= this.MAX_LENGTH) {
          await ctx.reply(content);
        } else {
          const chunks = this.splitIntoChunks(content, this.MAX_LENGTH);
          for (const chunk of chunks) {
            await ctx.reply(chunk);
          }
        }
      } catch (fallbackError) {
        this.logger.error('Fallback also failed:', fallbackError);
      }
    }
  }

  /**
   * Clean markdown for plain text display
   * Converts markdown to readable plain text
   */
  private cleanMarkdown(text: string): string {
    // Convert headings to plain text with emphasis
    text = text.replace(/^#{1,6}\s+(.+)$/gm, '▸ $1');

    // Convert **bold** to CAPS or just text
    text = text.replace(/\*\*([^*]+)\*\*/g, '$1');

    // Convert *italic* to plain text
    text = text.replace(/\*([^*]+)\*/g, '$1');

    // Convert _italic_ to plain text
    text = text.replace(/_([^_]+)_/g, '$1');

    // Convert `code` to plain text
    text = text.replace(/`([^`]+)`/g, '$1');

    // Keep links as [text](url) or just show text
    text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)');

    // Convert bullet points
    text = text.replace(/^[-*]\s+/gm, '• ');

    // Remove excessive whitespace
    text = text.replace(/\n{3,}/g, '\n\n');

    return text.trim();
  }

  /**
   * Split text into chunks at newline boundaries
   */
  private splitIntoChunks(text: string, maxLength: number): string[] {
    const chunks: string[] = [];
    const lines = text.split('\n');
    let currentChunk = '';

    for (const line of lines) {
      if (currentChunk.length + line.length + 1 > maxLength) {
        if (currentChunk) {
          chunks.push(currentChunk);
          currentChunk = '';
        }

        // If single line is too long, split it forcefully
        if (line.length > maxLength) {
          let remaining = line;
          while (remaining.length > maxLength) {
            chunks.push(remaining.substring(0, maxLength));
            remaining = remaining.substring(maxLength);
          }
          currentChunk = remaining;
        } else {
          currentChunk = line;
        }
      } else {
        currentChunk += (currentChunk ? '\n' : '') + line;
      }
    }

    if (currentChunk) {
      chunks.push(currentChunk);
    }

    return chunks;
  }
}
