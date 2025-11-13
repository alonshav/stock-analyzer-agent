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
var news_data_fetcher_exports = {};
__export(news_data_fetcher_exports, {
  NewsDataFetcher: () => NewsDataFetcher
});
module.exports = __toCommonJS(news_data_fetcher_exports);
var import_integrations = require("@stock-analyzer/mcp/integrations");
class NewsDataFetcher {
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
  async fetchNews(ticker, options = {}) {
    const {
      limit = 20,
      useCache = true,
      forceRefresh = false
    } = options;
    ticker = ticker.toUpperCase();
    const result = {
      ticker,
      timestamp: /* @__PURE__ */ new Date(),
      news: [],
      errors: []
    };
    const adapter = this.ensureAdapter();
    try {
      const cacheKey = `${ticker}:stock_news:${limit}`;
      let news = null;
      if (useCache && !forceRefresh) {
        news = this.cacheManager.get(cacheKey);
      }
      if (!news) {
        await this.rateLimiter.checkLimit(ticker);
        news = await adapter.getStockNews(ticker, limit);
        if (useCache && news) {
          this.cacheManager.set(cacheKey, news, "stock_news");
        }
      }
      result.news = news || [];
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      result.errors?.push(`Failed to fetch news: ${errorMessage}`);
      console.error(`Error fetching news for ${ticker}:`, error);
    }
    return result;
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  NewsDataFetcher
});
