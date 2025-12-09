import { Injectable, Logger } from '@nestjs/common';
import {
  ToolEvent,
  ToolResultEvent,
  ToolName,
  isToolName,
  FinancialDataType,
  FinancialDataTypeLabel,
  ReportType,
  ReportTypeLabel,
  PeriodType,
} from '@stock-analyzer/shared/types';

/**
 * ToolEventFormatterService - Format Tool Call and Result Messages
 *
 * SINGLE RESPONSIBILITY: Transform tool events into user-friendly HTML messages
 *
 * Handles:
 * - Tool call notifications (what's being fetched)
 * - Tool result messages (what was retrieved)
 * - Rich context extraction from tool inputs
 *
 * All messages use HTML formatting for Telegram parse_mode: 'HTML'
 */
@Injectable()
export class ToolEventFormatterService {
  private readonly logger = new Logger(ToolEventFormatterService.name);

  /**
   * Format tool call notification (HTML)
   */
  formatToolCall(data: ToolEvent): string {
    const cleanToolName = this.getCleanToolName(data.toolName);
    const input = data.toolInput || {};

    if (isToolName(data.toolName, ToolName.FETCH_COMPANY_DATA)) {
      return this.formatFetchCompanyData(input, data.ticker);
    } else if (isToolName(data.toolName, ToolName.CALCULATE_DCF)) {
      return this.formatCalculateDCF(input, data.ticker);
    } else if (isToolName(data.toolName, ToolName.GENERATE_PDF)) {
      return this.formatGeneratePDF(input, data.ticker);
    } else {
      return `🔧 <b>${cleanToolName}...</b>`;
    }
  }

  /**
   * Format tool result notification (HTML)
   */
  formatToolResult(data: ToolResultEvent): string {
    if (!data.toolName) {
      return '✅ <b>Tool completed successfully</b>';
    }

    const input = data.toolInput || {};

    if (isToolName(data.toolName, ToolName.FETCH_COMPANY_DATA)) {
      const dataTypes = (input['dataTypes'] as string[]) || [];
      const period = (input['period'] as PeriodType) || PeriodType.QUARTERLY;
      const limit = (input['limit'] as number) || 4;

      let message = `✅ <b>Financial Data Retrieved!</b>\n\n`;

      if (dataTypes.length > 0) {
        const typeLabels = dataTypes.map((type: string) => {
          return FinancialDataTypeLabel[type as FinancialDataType] || type;
        });
        message += `<b>Data fetched:</b>\n`;
        typeLabels.forEach((label: string) => {
          message += `  ▪ ${label}\n`;
        });
      }

      message += `\n<b>Period:</b> ${period === PeriodType.QUARTERLY ? 'Last ' + limit + ' quarters' : 'Last ' + limit + ' years'}\n\n`;
      message += `<i>⏰ Analysis may take 1-2 minutes. Please wait...</i>`;

      return message;
    } else if (isToolName(data.toolName, ToolName.CALCULATE_DCF)) {
      const projectionYears = (input['projectionYears'] as number) || 5;
      const discountRate = (input['discountRate'] as number) || 0.10;

      return `✅ <b>DCF Valuation Complete!</b>\n\n` +
             `<b>Parameters:</b>\n` +
             `  ▪ Projection: ${projectionYears} years\n` +
             `  ▪ Discount rate: ${(discountRate * 100).toFixed(1)}%`;
    } else if (isToolName(data.toolName, ToolName.GENERATE_PDF)) {
      const reportType = (input['reportType'] as ReportType) || ReportType.SUMMARY;
      const label = ReportTypeLabel[reportType as ReportType] || reportType;

      return `✅ <b>${label} PDF Generated!</b>\n\n<i>📨 Sending document now...</i>`;
    } else {
      return '✅ <b>Tool completed successfully</b>';
    }
  }

  /**
   * Format fetch_company_data tool call (HTML)
   */
  private formatFetchCompanyData(input: Record<string, unknown>, ticker: string): string {
    const dataTypes = (input['dataTypes'] as string[]) || [];
    const period = (input['period'] as PeriodType) || PeriodType.QUARTERLY;
    const limit = (input['limit'] as number) || 4;

    let message = `📊 <b>Fetching ${ticker} Financial Data</b>\n\n`;

    if (dataTypes.length > 0) {
      const typeLabels = dataTypes.map((type: string) => {
        return FinancialDataTypeLabel[type as FinancialDataType] || type;
      });
      message += `<b>Data:</b> ${typeLabels.join(', ')}\n`;
    }

    message += `<b>Period:</b> ${period === PeriodType.QUARTERLY ? 'Last ' + limit + ' quarters' : 'Last ' + limit + ' years'}\n\n`;
    message += `<i>⏳ This may take 30-60 seconds...</i>`;

    return message;
  }

  /**
   * Format calculate_dcf tool call (HTML)
   */
  private formatCalculateDCF(input: Record<string, unknown>, ticker: string): string {
    const projectionYears = (input['projectionYears'] as number) || 5;
    const discountRate = (input['discountRate'] as number) || 0.10;

    return `🧮 <b>Running DCF Valuation</b>\n\n` +
           `<b>Ticker:</b> <code>${ticker}</code>\n` +
           `<b>Projection:</b> ${projectionYears} years\n` +
           `<b>Discount Rate:</b> ${(discountRate as number * 100).toFixed(1)}%\n\n` +
           `<i>⏳ Calculating intrinsic value...</i>`;
  }

  /**
   * Format generate_pdf tool call (HTML)
   */
  private formatGeneratePDF(input: Record<string, unknown>, ticker: string): string {
    const reportType = (input['reportType'] as ReportType) || ReportType.SUMMARY;
    const label = ReportTypeLabel[reportType as ReportType] || reportType;

    return `📄 <b>Generating ${label} PDF Report</b>\n\n` +
           `<b>Ticker:</b> <code>${ticker}</code>\n\n` +
           `<i>⏳ Creating document...</i>`;
  }

  /**
   * Get clean tool name (remove MCP prefix)
   */
  private getCleanToolName(toolName: string): string {
    return toolName
      .replace('mcp__stock-analyzer__', '')
      .replace(/_/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
}
