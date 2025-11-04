#!/usr/bin/env node
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var tool_registry_exports = {};
__export(tool_registry_exports, {
  ToolRegistry: () => ToolRegistry,
  createToolRegistry: () => createToolRegistry,
  getToolsRegistry: () => getToolsRegistry
});
module.exports = __toCommonJS(tool_registry_exports);
var import_company_data_fetcher = require("./data-fetching/company-data-fetcher");
var import_dcf_calculator = require("./dcf/dcf-calculator");
var import_utils = require("@stock-analyzer/shared/utils");
var import_generate_pdf_tool = require("./pdf/generate-pdf-tool");
var import_types2 = require("@stock-analyzer/shared/types");
var import_sentiment_data_fetcher = require("./sentiment/sentiment-data-fetcher");
var import_news_data_fetcher = require("./news/news-data-fetcher");
class ToolRegistry {
  constructor(cacheManager, rateLimiter) {
    this.cacheManager = cacheManager;
    this.rateLimiter = rateLimiter;
    this.companyDataFetcher = new import_company_data_fetcher.CompanyDataFetcher(cacheManager, rateLimiter);
    this.dcfCalculator = new import_dcf_calculator.DCFCalculator();
    this.sentimentDataFetcher = new import_sentiment_data_fetcher.SentimentDataFetcher(cacheManager, rateLimiter);
    this.newsDataFetcher = new import_news_data_fetcher.NewsDataFetcher(cacheManager, rateLimiter);
  }
  /**
   * Get all available tools as MCP Tool definitions
   */
  getTools() {
    return [
      {
        name: import_types2.ToolName.FETCH_COMPANY_DATA,
        description: `Fetch essential financial data for a company in a single comprehensive call.

CRITICAL: Call this tool ONLY ONCE per analysis. It returns everything you need:
- Company profile (sector, industry, market cap, description)
- Current stock quote (price, volume, day change)
- Income statements (revenue, earnings, margins)
- Balance sheets (assets, liabilities, equity)
- Cash flow statements (operating, investing, financing)

FLEXIBLE DATA RETRIEVAL:
- Default: 4 quarters of data (1 year) - optimized for token limits
- Trend analysis: Use limit=8 for 2 years of quarterly data
- Earnings analysis: Use limit=4-8 depending on depth needed
- Quick checks: Use limit=1-2 for recent data only
- Annual data: Use period='annual' for yearly financials

STAY WITHIN TOKEN LIMITS:
- 4 quarters (default): ~15K tokens - safe for all use cases
- 8 quarters: ~25K tokens - use only when trend analysis is critical
- Consider using limit=2 for quick sentiment/news analysis

DO NOT make multiple calls - all essential data is included in one response.`,
        inputSchema: {
          type: "object",
          properties: {
            ticker: {
              type: "string",
              description: "Stock ticker symbol (e.g., AAPL, GOOGL)"
            },
            period: {
              type: "string",
              enum: ["quarter", "annual"],
              description: 'Time period for financial data. Default: "quarter" (quarterly data)',
              default: "quarter"
            },
            limit: {
              type: "number",
              description: "Number of periods to fetch. Default: 4 (1 year of quarterly data). Use 8 for 2-year trends, 1-2 for quick analysis.",
              default: 4,
              minimum: 1,
              maximum: 12
            }
          },
          required: ["ticker"]
        }
      },
      {
        name: import_types2.ToolName.CALCULATE_DCF,
        description: "Calculate DCF (Discounted Cash Flow) valuation using provided projections and assumptions. Returns enterprise value, equity value, and fair value per share.",
        inputSchema: {
          type: "object",
          properties: {
            projectedFreeCashFlows: {
              type: "array",
              items: { type: "number" },
              description: "Array of projected free cash flows for each year (in USD)"
            },
            terminalGrowthRate: {
              type: "number",
              description: "Terminal growth rate (e.g., 0.025 for 2.5%)"
            },
            discountRate: {
              type: "number",
              description: "WACC/discount rate (e.g., 0.10 for 10%)"
            },
            netDebt: {
              type: "number",
              description: "Net debt (total debt minus cash) in USD"
            },
            sharesOutstanding: {
              type: "number",
              description: "Diluted shares outstanding"
            },
            currentRevenue: {
              type: "number",
              description: "Optional: Current year revenue for context"
            },
            projectedRevenues: {
              type: "array",
              items: { type: "number" },
              description: "Optional: Array of projected revenues corresponding to FCF projections"
            },
            assumptions: {
              type: "object",
              description: "Optional: Additional assumptions and context for reference",
              properties: {
                projectionYears: { type: "number" },
                baseYear: { type: "string" }
              }
            }
          },
          required: ["projectedFreeCashFlows", "terminalGrowthRate", "discountRate", "netDebt", "sharesOutstanding"]
        }
      },
      {
        name: import_types2.ToolName.TEST_API_CONNECTION,
        description: "Test if the FMP API key is valid and working. Returns connection status.",
        inputSchema: {
          type: "object",
          properties: {}
        }
      },
      {
        name: import_types2.ToolName.FETCH_SENTIMENT_DATA,
        description: `Fetch sentiment analysis data for a stock ticker.

Returns:
- News sentiment from multiple sources
- Social media sentiment (Twitter, Reddit, StockTwits)
- Analyst ratings and grades
- Sentiment trend changes

Use this to gauge market mood and investor sentiment for investment decisions.`,
        inputSchema: {
          type: "object",
          properties: {
            ticker: {
              type: "string",
              description: "Stock ticker symbol (e.g., AAPL, TSLA)"
            },
            includeNews: {
              type: "boolean",
              description: "Include news sentiment analysis",
              default: true
            },
            includeSocial: {
              type: "boolean",
              description: "Include social media sentiment",
              default: true
            },
            includeGrades: {
              type: "boolean",
              description: "Include analyst grades",
              default: true
            }
          },
          required: ["ticker"]
        }
      },
      {
        name: import_types2.ToolName.FETCH_NEWS,
        description: `Fetch recent news articles for a stock ticker.

Returns up to 20 recent news articles with:
- Headline and summary
- Publication date and source
- News URL
- Related tickers

Use this to understand recent developments affecting the stock.`,
        inputSchema: {
          type: "object",
          properties: {
            ticker: {
              type: "string",
              description: "Stock ticker symbol"
            },
            limit: {
              type: "number",
              description: "Number of articles to fetch (max 20)",
              default: 10
            }
          },
          required: ["ticker"]
        }
      },
      import_generate_pdf_tool.generatePDFTool
    ];
  }
  /**
   * Execute a tool by name with given arguments
   */
  async executeTool(name, args) {
    switch (name) {
      case import_types2.ToolName.FETCH_COMPANY_DATA:
        return await this.handleFetchCompanyData(args);
      case import_types2.ToolName.CALCULATE_DCF:
        return await this.handleCalculateDCF(args);
      case import_types2.ToolName.TEST_API_CONNECTION:
        return await this.handleTestApiConnection();
      case import_types2.ToolName.GENERATE_PDF:
        return await (0, import_generate_pdf_tool.handleGeneratePDF)(args);
      case import_types2.ToolName.FETCH_SENTIMENT_DATA:
        return await this.handleFetchSentimentData(args);
      case import_types2.ToolName.FETCH_NEWS:
        return await this.handleFetchNews(args);
      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  }
  async handleFetchCompanyData(args) {
    const { ticker, period = "quarter", limit = 4 } = args;
    if (!ticker) {
      throw new Error("Ticker symbol is required");
    }
    const validatedLimit = Math.min(Math.max(limit, 1), 12);
    const dataTypes = [
      "profile",
      "quote",
      "income_statement",
      "balance_sheet",
      "cash_flow"
    ];
    const options = {
      period,
      limit: validatedLimit
    };
    const data = await this.companyDataFetcher.fetchData(ticker, dataTypes, options);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(data, null, 2)
        }
      ]
    };
  }
  async handleCalculateDCF(args) {
    const {
      projectedFreeCashFlows,
      terminalGrowthRate,
      discountRate,
      netDebt,
      sharesOutstanding,
      currentRevenue,
      projectedRevenues,
      assumptions
    } = args;
    if (!projectedFreeCashFlows || !Array.isArray(projectedFreeCashFlows)) {
      throw new Error("projectedFreeCashFlows array is required for DCF analysis");
    }
    if (typeof terminalGrowthRate !== "number") {
      throw new Error("terminalGrowthRate is required for DCF analysis");
    }
    if (typeof discountRate !== "number") {
      throw new Error("discountRate is required for DCF analysis");
    }
    if (typeof netDebt !== "number") {
      throw new Error("netDebt is required for DCF analysis");
    }
    if (typeof sharesOutstanding !== "number") {
      throw new Error("sharesOutstanding is required for DCF analysis");
    }
    try {
      const dcfResults = this.dcfCalculator.calculateDCF({
        projectedFreeCashFlows,
        terminalGrowthRate,
        discountRate,
        netDebt,
        sharesOutstanding,
        currentRevenue,
        projectedRevenues,
        assumptions
      });
      const formattedResults = this.dcfCalculator.formatResults(dcfResults);
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({
              dcfResults,
              formattedAnalysis: formattedResults
            }, null, 2)
          }
        ]
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error in DCF calculation";
      throw new Error(`DCF calculation failed: ${errorMessage}`);
    }
  }
  async handleTestApiConnection() {
    try {
      const apiKey = process.env["FMP_API_KEY"];
      if (!apiKey) {
        return {
          content: [
            {
              type: "text",
              text: "Error: FMP_API_KEY environment variable is not set. Please add it to your environment configuration."
            }
          ]
        };
      }
      await this.companyDataFetcher.fetchData("AAPL", ["quote"]);
      return {
        content: [
          {
            type: "text",
            text: `\u2705 API connection successful!
API Key: ${apiKey.substring(0, 4)}...${apiKey.substring(apiKey.length - 4)}
Test data retrieved for AAPL.`
          }
        ]
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      return {
        content: [
          {
            type: "text",
            text: `\u274C API connection failed!
${errorMessage}

Please check:
1. Your FMP_API_KEY is correct
2. You have an active FMP subscription
3. Your API limits haven't been exceeded`
          }
        ]
      };
    }
  }
  async handleFetchSentimentData(args) {
    const { ticker, includeNews, includeSocial, includeGrades } = args;
    if (!ticker) {
      throw new Error("Ticker symbol is required");
    }
    const sentimentData = await this.sentimentDataFetcher.fetchSentimentData(ticker, {
      includeNews: includeNews !== false,
      includeSocial: includeSocial !== false,
      includeGrades: includeGrades !== false
    });
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(sentimentData, null, 2)
        }
      ]
    };
  }
  async handleFetchNews(args) {
    const { ticker, limit = 10 } = args;
    if (!ticker) {
      throw new Error("Ticker symbol is required");
    }
    const newsData = await this.newsDataFetcher.fetchNews(ticker, {
      limit: Math.min(limit, 20)
      // Cap at 20
    });
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(newsData, null, 2)
        }
      ]
    };
  }
  /**
   * Get company data fetcher instance (for direct use in Agent)
   */
  getCompanyDataFetcher() {
    return this.companyDataFetcher;
  }
  /**
   * Get DCF calculator instance (for direct use in Agent)
   */
  getDCFCalculator() {
    return this.dcfCalculator;
  }
}
function createToolRegistry() {
  const cacheManager = new import_utils.CacheManager();
  const rateLimiter = new import_utils.RateLimiter();
  return new ToolRegistry(cacheManager, rateLimiter);
}
function getToolsRegistry() {
  const registry = createToolRegistry();
  return registry.getTools();
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ToolRegistry,
  createToolRegistry,
  getToolsRegistry
});
