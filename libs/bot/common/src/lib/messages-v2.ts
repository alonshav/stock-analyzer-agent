/**
 * BotMessages V2 - Rich HTML Formatted Messages
 *
 * Enhanced message templates using:
 * - HTML formatting (bold, code, italic)
 * - Emojis for visual emphasis
 * - Clean structure
 * - Proper spacing and hierarchy
 *
 * All messages support HTML parse_mode.
 */

const isDev = process.env['NODE_ENV'] === 'development';
const devBadge = isDev ? ' 🔧 <b>[DEV]</b>' : '';

export const BotMessagesV2 = {
  // --- Session Management ---

  NEW_SESSION: `
🔄 <b>New Session Started!</b>

Previous conversation cleared. Let's start fresh!

━━━━━━━━━━━━━━━━━━━━━━━━━

<b>📊 Available Commands:</b>

<b>Analysis:</b>
  /analyze TICKER - Full stock analysis + DCF
  /earnings TICKER [Q] - Quarterly earnings analysis
  /earnings_summary TICKER - Quick earnings snapshot
  /sentiment TICKER - Market sentiment analysis
  /news TICKER - Recent news impact

<b>Session:</b>
  /status - View session info
  /new or /reset - Start another fresh session
  /help - Show all commands

━━━━━━━━━━━━━━━━━━━━━━━━━

💬 <b>You can also ask questions naturally:</b>
  <i>"What's AAPL's P/E ratio?"</i>
  <i>"Compare TSLA to RIVN"</i>
  <i>"Explain free cash flow"</i>

Ready when you are!
`.trim(),

  NEW_SESSION_FAILED: `
⚠️ <b>Failed to Start Session</b>

<b>What to try:</b>
  ▪ Try again in a moment
  ▪ Use /help for assistance

<i>If this persists, please report it.</i>
`.trim(),

  NO_ACTIVE_SESSION: `
💤 <b>No Active Session</b>

<b>To get started:</b>
  ▪ Use /new to start a conversation
  ▪ Use /analyze TICKER for analysis

<i>Example: /analyze AAPL</i>
`.trim(),

  // --- Errors ---

  GENERIC_ERROR: `
⚠️ <b>Something Went Wrong</b>

<b>What to try:</b>
  ▪ Use /new to start fresh
  ▪ Use /status to check session
  ▪ Use /help for assistance

<i>If this persists, please report it.</i>
`.trim(),

  UNABLE_TO_IDENTIFY_CHAT: `
⚠️ <b>Unable to Identify Chat</b>

Please try your command again.
`.trim(),

  ANALYSIS_FAILED: (ticker: string) => `
⚠️ <b>Analysis Failed</b>

<b>Ticker:</b> <code>${ticker}</code>

<b>What to try:</b>
  ▪ Check ticker symbol is correct
  ▪ Wait a moment and try again
  ▪ Use /status to check session

<i>Need help? Use /help</i>
`.trim(),

  SESSION_STATUS_FAILED: `
⚠️ <b>Failed to Get Status</b>

<b>What to try:</b>
  ▪ Try again in a moment
  ▪ Use /new if session is stuck

<i>Use /help for assistance</i>
`.trim(),

  WAIT_FOR_RESPONSE: `
⏳ <b>Please Wait...</b>

I'm still processing your previous request.

<i>Use /stop to cancel if needed</i>
`.trim(),

  // --- Conversation ---

  CONTEXT_COMPACTED: `
🔄 <b>Context Optimized</b>

Your conversation grew large and was compacted to maintain performance.

<b>You can:</b>
  ▪ Continue chatting normally
  ▪ Use /new for a fresh start

<i>All your data is still available!</i>
`.trim(),

  CONVERSATION_FAILED: `
⚠️ <b>Conversation Failed</b>

<b>What to try:</b>
  ▪ Try your question again
  ▪ Use /new to start fresh
  ▪ Simplify your question

<i>Use /help for assistance</i>
`.trim(),

  // --- Commands ---

  ANALYZE_USAGE: `
ℹ️ <b>Usage: /analyze TICKER</b>

<b>Example:</b>
  <code>/analyze AAPL</code>

<i>Ticker must be a valid stock symbol</i>
`.trim(),

  STARTING_ANALYSIS: (ticker: string) => `
📊 <b>Starting Analysis: ${ticker}</b>

⏳ This may take 1-2 minutes...

<i>I'll notify you of each step!</i>
`.trim(),

  // --- Earnings Commands ---

  EARNINGS_USAGE: `
ℹ️ <b>Usage: /earnings TICKER [QUARTER]</b>

<b>Examples:</b>
  <code>/earnings AAPL</code>
  <code>/earnings TSLA Q3</code>
  <code>/earnings MSFT Q4-2024</code>
`.trim(),

  STARTING_EARNINGS_ANALYSIS: (ticker: string, quarter?: string) =>
    quarter
      ? `📈 <b>Analyzing ${quarter} Earnings: ${ticker}</b>\n\n⏳ Deep dive into quarterly results...`
      : `📈 <b>Analyzing Latest Earnings: ${ticker}</b>\n\n⏳ Deep dive into quarterly results...`,

  EARNINGS_ANALYSIS_FAILED: (ticker: string) => `
⚠️ <b>Earnings Analysis Failed</b>

<b>Ticker:</b> <code>${ticker}</code>

<b>What to try:</b>
  ▪ Check ticker symbol is correct
  ▪ Wait a moment and try again

<i>Need help? Use /help</i>
`.trim(),

  EARNINGS_SUMMARY_USAGE: `
ℹ️ <b>Usage: /earnings_summary TICKER</b>

<b>Example:</b>
  <code>/earnings_summary AAPL</code>

<i>Quick snapshot of latest earnings (30 seconds)</i>
`.trim(),

  EARNINGS_SUMMARY_FAILED: (ticker: string) => `
⚠️ <b>Earnings Summary Failed</b>

<b>Ticker:</b> <code>${ticker}</code>

<b>What to try:</b>
  ▪ Check ticker symbol is correct
  ▪ Wait a moment and try again
`.trim(),

  // --- Sentiment Commands ---

  SENTIMENT_USAGE: `
ℹ️ <b>Usage: /sentiment TICKER</b>

<b>Example:</b>
  <code>/sentiment AAPL</code>

<i>Analyzes news &amp; social media sentiment</i>
`.trim(),

  STARTING_SENTIMENT_ANALYSIS: (ticker: string) => `
📰 <b>Analyzing Sentiment: ${ticker}</b>

⏳ Gathering news &amp; social signals...
`.trim(),

  SENTIMENT_ANALYSIS_FAILED: (ticker: string) => `
⚠️ <b>Sentiment Analysis Failed</b>

<b>Ticker:</b> <code>${ticker}</code>

<b>What to try:</b>
  ▪ Check ticker symbol is correct
  ▪ Wait a moment and try again
`.trim(),

  // --- News Commands ---

  NEWS_USAGE: `
ℹ️ <b>Usage: /news TICKER</b>

<b>Example:</b>
  <code>/news AAPL</code>

<i>Recent news impact analysis</i>
`.trim(),

  STARTING_NEWS_ANALYSIS: (ticker: string) => `
📰 <b>Analyzing News: ${ticker}</b>

⏳ Fetching recent headlines...
`.trim(),

  NEWS_ANALYSIS_FAILED: (ticker: string) => `
⚠️ <b>News Analysis Failed</b>

<b>Ticker:</b> <code>${ticker}</code>

<b>What to try:</b>
  ▪ Check ticker symbol is correct
  ▪ Wait a moment and try again
`.trim(),

  // --- Disclaimer ---

  DISCLAIMER_FULL: `
⚠️ <b>FINANCIAL DISCLAIMER</b>

Stock Analyzer Bot provides <b>educational financial analysis ONLY</b>. This is NOT investment advice.

<b>Key Points:</b>
  ▪ We are NOT licensed financial advisors
  ▪ We do NOT recommend specific investments
  ▪ YOU are solely responsible for your decisions
  ▪ All investments carry risk (including loss of principal)
  ▪ Past performance ≠ future results
  ▪ Data may contain errors or delays

<b>By using this bot, you acknowledge:</b>
  ✓ You've read and understood this disclaimer
  ✓ You'll conduct your own research
  ✓ You'll consult licensed professionals before investing
  ✓ You accept all investment risks

<i>Questions? Contact support.</i>
`.trim(),

  // --- Welcome Messages ---

  WELCOME_WITH_DISCLAIMER: `
👋 <b>Welcome to Stock Analyzer${devBadge}!</b>

⚠️ <b>DISCLAIMER</b>
This bot provides educational analysis only.
NOT investment advice. You're responsible for
your investment decisions. Always consult a
licensed financial advisor.

<i>By continuing, you acknowledge the above.</i>

━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 <b>WHAT I CAN DO:</b>

<b>📊 Stock Analysis Commands:</b>
  /analyze TICKER
  → Full comprehensive analysis with DCF valuation
  → Includes PDF report (2-3 minutes)

  /earnings TICKER [Q]
  → Deep quarterly earnings analysis
  → Example: <code>/earnings AAPL Q4</code>

  /earnings_summary TICKER
  → Quick earnings snapshot (30 seconds)

  /sentiment TICKER
  → Market sentiment from news &amp; social media

  /news TICKER
  → Recent news impact analysis

<b>💬 Conversation Mode:</b>
  After running an analysis, you can ask follow-up
  questions naturally:
  <i>"What's the P/E ratio?"</i>
  <i>"Compare to MSFT"</i>
  <i>"What are the risks?"</i>

<b>🛠️ Utility Commands:</b>
  /status - View your active session
  /new or /reset - Start fresh analysis
  /disclaimer - View full legal terms
  /help - Show command list

━━━━━━━━━━━━━━━━━━━━━━━━━

🚀 <b>QUICK START:</b>

1️⃣ Run an analysis:
   <code>/analyze AAPL</code>

2️⃣ Ask follow-up questions:
   <i>"What's driving the valuation?"</i>

3️⃣ Try other commands:
   <code>/sentiment TSLA</code>

━━━━━━━━━━━━━━━━━━━━━━━━━

Need help? Type /help anytime!
`.trim(),

  WELCOME_BACK: `
👋 <b>Welcome back to Stock Analyzer${devBadge}!</b>

<b>📊 Quick Commands:</b>
  /analyze TICKER - Full analysis with DCF
  /earnings TICKER - Quarterly earnings deep-dive
  /sentiment TICKER - Market sentiment analysis
  /news TICKER - Recent news impact

💬 Or just ask a question naturally!

Type /help to see all commands.
`.trim(),

  // --- Help ---

  HELP_TEXT: `
🤖 <b>Stock Analyzer Bot${devBadge}</b>

<b>📊 Analysis Commands</b>
/analyze TICKER - Full stock analysis
  <i>Example: /analyze AAPL</i>
/earnings TICKER [Q] - Quarterly earnings analysis
/earnings_summary TICKER - Quick earnings snapshot
/sentiment TICKER - Market sentiment analysis
/news TICKER - Recent news impact analysis

<b>💬 Conversation</b>
Ask me anything about stocks, finance, or economics!
  <i>"What's a good P/E ratio?"</i>
  <i>"Compare AAPL vs MSFT"</i>
  <i>"Explain DCF valuation"</i>

<b>🔧 Session Management</b>
/status - View current session info
/new or /reset - Start fresh session
/stop - Stop current analysis
/disclaimer - View financial disclaimer

<b>ℹ️ Help</b>
/help - Show this message

<i>💡 Tip: You can ask follow-up questions after analysis!</i>
`.trim(),

  // --- Stop Command ---

  STOPPED: `
❌ <b>Stopped</b>

Analysis has been cancelled.

<b>What's next?</b>
  ▪ Use /analyze for another stock
  ▪ Use /new to start fresh
  ▪ Ask me any question!
`.trim(),

  NOTHING_TO_STOP: `
ℹ️ <b>Nothing to Stop</b>

No active analysis or conversation is running.

<i>Use /analyze TICKER to start analysis</i>
`.trim(),

  // --- Tool Events ---

  FETCHING_DATA: (ticker: string, dataTypes: string[], period: string) => `
🔧 <b>Fetching ${ticker} Financial Data</b>

<b>Data Types:</b>
${dataTypes.map((t) => `  ▪ ${t}`).join('\n')}

<b>Period:</b> ${period}

⏳ <i>This may take 30-60 seconds...</i>
`.trim(),

  DATA_FETCHED: (dataTypes: string[], period: string) => `
✅ <b>Financial Data Retrieved!</b>

<b>Retrieved:</b>
${dataTypes.map((t) => `  ▪ ${t}`).join('\n')}

<b>Period:</b> ${period}

⏰ <i>Analysis may take 1-2 minutes. Please wait...</i>
`.trim(),

  RUNNING_DCF: (ticker: string, years: number, discountRate: number) => `
🧮 <b>Running DCF Valuation</b>

<b>Ticker:</b> <code>${ticker}</code>
<b>Projection:</b> ${years} years
<b>Discount Rate:</b> ${(discountRate * 100).toFixed(1)}%

⏳ <i>Calculating intrinsic value...</i>
`.trim(),

  DCF_COMPLETE: (years: number, discountRate: number) => `
✅ <b>DCF Valuation Complete!</b>

<b>Parameters:</b>
  ▪ Projection: ${years} years
  ▪ Discount rate: ${(discountRate * 100).toFixed(1)}%

📊 <i>Results included in final report</i>
`.trim(),

  GENERATING_PDF: (ticker: string, reportType: string) => `
📄 <b>Generating PDF Report</b>

<b>Ticker:</b> <code>${ticker}</code>
<b>Type:</b> ${reportType}

⏳ <i>Creating document...</i>
`.trim(),

  PDF_GENERATED: (reportType: string) => `
✅ <b>${reportType} PDF Generated!</b>

📨 <i>Sending document now...</i>
`.trim(),

  // --- Thinking ---

  THINKING: `💭 <b>Thinking...</b>`,

  // --- Session Status ---

  SESSION_INFO: (params: {
    sessionId: string;
    status: string;
    duration: string;
    messageCount: number;
    workflowCount: number;
    recentWorkflows?: Array<{ type: string; ticker?: string; completed: boolean }>;
  }) => {
    let msg = `
📊 <b>Session Status</b>

<b>Session ID:</b> <code>${params.sessionId.slice(0, 16)}...</code>
<b>Status:</b> ${params.status === 'active' ? '🟢 ACTIVE' : '⚪ STOPPED'}
<b>Duration:</b> ${params.duration}
<b>Messages:</b> ${params.messageCount}
<b>Workflows:</b> ${params.workflowCount}
`.trim();

    if (params.recentWorkflows && params.recentWorkflows.length > 0) {
      msg += `\n\n<b>Recent Workflows:</b>`;
      params.recentWorkflows.forEach((wf) => {
        msg += `\n  ▪ ${wf.type}`;
        if (wf.ticker) msg += ` (<code>${wf.ticker}</code>)`;
        msg += wf.completed ? ' ✓' : ' <i>(in progress)</i>';
      });
    }

    msg += `\n\n<i>Use /new to start a fresh session</i>`;
    return msg;
  },

  // --- Analysis Complete ---

  ANALYSIS_COMPLETE: (duration: number, model: string) => `
✅ <b>Analysis Complete!</b>

⏱️ Duration: ${duration}s
🤖 Model: ${model}

💬 <i>You can now ask follow-up questions!</i>
`.trim(),

  // --- PDF Caption ---

  PDF_CAPTION: (ticker: string, reportType: string, fileSize: number) =>
    `📄 <b>${ticker}</b> ${reportType === 'full' ? 'Full Analysis' : 'Executive Summary'} Report\n<i>File size: ${Math.round(fileSize / 1024)}KB</i>`,

  PDF_SEND_FAILED: (fileSize: number) =>
    `⚠️ PDF generated but failed to send.\n<i>Size: ${Math.round(fileSize / 1024)}KB</i>`,
} as const;

/**
 * Type for BotMessagesV2 with both static strings and parameterized functions
 */
export type BotMessagesV2Type = typeof BotMessagesV2;
