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
var sentiment_data_fetcher_exports = {};
__export(sentiment_data_fetcher_exports, {
  SentimentDataFetcher: () => SentimentDataFetcher
});
module.exports = __toCommonJS(sentiment_data_fetcher_exports);
var import_integrations = require("@stock-analyzer/mcp/integrations");
class SentimentDataFetcher {
  constructor(cacheManager, rateLimiter) {
    this.fmpAdapter = null;
    this.cacheManager = cacheManager;
    this.rateLimiter = rateLimiter;
  }
  ensureAdapter() {
    if (!this.fmpAdapter) {
      const apiKey = process.env["FMP_API_KEY"];
      if (!apiKey) {
        throw new Error("FMP_API_KEY environment variable is required");
      }
      this.fmpAdapter = new import_integrations.FMPAdapter(apiKey);
    }
    return this.fmpAdapter;
  }
  async fetchSentimentData(ticker, options = {}) {
    const {
      includeNews = true,
      includeSocial = true,
      includeGrades = true,
      useCache = true,
      forceRefresh = false
    } = options;
    ticker = ticker.toUpperCase();
    const result = {
      ticker,
      timestamp: /* @__PURE__ */ new Date(),
      errors: []
    };
    const adapter = this.ensureAdapter();
    if (includeNews) {
      try {
        const cacheKey = `${ticker}:news_sentiment`;
        let newsSentiment = null;
        if (useCache && !forceRefresh) {
          newsSentiment = this.cacheManager.get(cacheKey);
        }
        if (!newsSentiment) {
          await this.rateLimiter.checkLimit(ticker);
          newsSentiment = await adapter.getStockNewsSentiment(ticker);
          if (useCache && newsSentiment) {
            this.cacheManager.set(cacheKey, newsSentiment, "news_sentiment");
          }
        }
        result.newsSentiment = newsSentiment || [];
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        result.errors?.push(`Failed to fetch news sentiment: ${errorMessage}`);
        console.error(`Error fetching news sentiment for ${ticker}:`, error);
      }
    }
    if (includeSocial) {
      try {
        const cacheKey = `${ticker}:social_sentiment`;
        let socialSentiment = null;
        if (useCache && !forceRefresh) {
          socialSentiment = this.cacheManager.get(cacheKey);
        }
        if (!socialSentiment) {
          await this.rateLimiter.checkLimit(ticker);
          socialSentiment = await adapter.getSocialSentiment(ticker);
          if (useCache && socialSentiment) {
            this.cacheManager.set(cacheKey, socialSentiment, "social_sentiment");
          }
        }
        result.socialSentiment = socialSentiment;
        const changesKey = `${ticker}:sentiment_changes`;
        let sentimentChanges = null;
        if (useCache && !forceRefresh) {
          sentimentChanges = this.cacheManager.get(changesKey);
        }
        if (!sentimentChanges) {
          await this.rateLimiter.checkLimit(ticker);
          sentimentChanges = await adapter.getSocialSentimentChanges(ticker);
          if (useCache && sentimentChanges) {
            this.cacheManager.set(changesKey, sentimentChanges, "sentiment_changes");
          }
        }
        result.sentimentChanges = sentimentChanges || [];
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        result.errors?.push(`Failed to fetch social sentiment: ${errorMessage}`);
        console.error(`Error fetching social sentiment for ${ticker}:`, error);
      }
    }
    if (includeGrades) {
      try {
        const cacheKey = `${ticker}:stock_grades`;
        let stockGrades = null;
        if (useCache && !forceRefresh) {
          stockGrades = this.cacheManager.get(cacheKey);
        }
        if (!stockGrades) {
          await this.rateLimiter.checkLimit(ticker);
          stockGrades = await adapter.getStockGrades(ticker, 10);
          if (useCache && stockGrades) {
            this.cacheManager.set(cacheKey, stockGrades, "stock_grades");
          }
        }
        result.stockGrades = stockGrades || [];
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        result.errors?.push(`Failed to fetch stock grades: ${errorMessage}`);
        console.error(`Error fetching stock grades for ${ticker}:`, error);
      }
    }
    return result;
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SentimentDataFetcher
});
