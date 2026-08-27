// Type definitions for the day trading system

export interface MarketData {
  symbol: string;
  price: number;
  timestamp: Date;
  volume: number;
  high: number;
  low: number;
  open: number;
  close: number;
  changePercent: number;
  bid: number;
  ask: number;
  bidSize: number;
  askSize: number;
}

export interface NewsItem {
  id: string;
  title: string;
  description: string;
  source: string;
  url: string;
  publishedAt: Date;
  sentiment: 'positive' | 'negative' | 'neutral';
  relevantSymbols: string[];
  sentimentScore: number; // -1 to 1
  importance: 'low' | 'medium' | 'high' | 'critical';
}

export interface PoliticalEvent {
  id: string;
  event: string;
  date: Date;
  country: string;
  type: 'election' | 'policy' | 'economic_data' | 'fed_decision' | 'trade_war' | 'sanctions';
  affectedSectors: string[];
  affectedSymbols: string[];
  expectedImpact: 'low' | 'medium' | 'high' | 'critical';
  description: string;
}

export interface TradeSignal {
  symbol: string;
  action: 'BUY' | 'SELL' | 'HOLD';
  confidence: number; // 0 to 1
  entryPrice: number;
  stopLoss: number;
  takeProfit: number;
  riskRewardRatio: number;
  timestamp: Date;
  reasons: string[];
  technicalSignals: TechnicalSignal[];
  sentimentSignals: SentimentSignal[];
  politicalSignals: PoliticalSignal[];
}

export interface TechnicalSignal {
  indicator: string;
  value: number;
  signal: 'BUY' | 'SELL' | 'NEUTRAL';
  strength: number; // 0 to 1
}

export interface SentimentSignal {
  source: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  score: number;
  newsCount: number;
  averageImportance: string;
}

export interface PoliticalSignal {
  event: string;
  type: string;
  impact: string;
  bullishBias: number; // -1 to 1
}

export interface Portfolio {
  userId: string;
  cash: number;
  positions: Position[];
  totalValue: number;
  dayGainLoss: number;
  dayGainLossPercent: number;
  yearToDateGainLoss: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Position {
  symbol: string;
  quantity: number;
  averageEntryPrice: number;
  currentPrice: number;
  totalCost: number;
  currentValue: number;
  gainLoss: number;
  gainLossPercent: number;
  enteredAt: Date;
  stopLoss?: number;
  takeProfit?: number;
}

export interface Order {
  orderId: string;
  symbol: string;
  orderType: 'MARKET' | 'LIMIT' | 'STOP_LOSS' | 'TAKE_PROFIT';
  action: 'BUY' | 'SELL';
  quantity: number;
  price: number;
  limitPrice?: number;
  stopPrice?: number;
  status: 'PENDING' | 'FILLED' | 'CANCELLED' | 'PARTIALLY_FILLED';
  filledQuantity: number;
  filledPrice?: number;
  createdAt: Date;
  filledAt?: Date;
  expiresAt?: Date;
}

export interface RiskProfile {
  maxDailyLossPercent: number;
  maxPositionSize: number; // as % of portfolio
  maxLeverage: number;
  minRiskRewardRatio: number;
  maxCorrelation: number; // between positions
  sectorExposureLimits: Record<string, number>;
}

export interface Trade {
  tradeId: string;
  symbol: string;
  entryPrice: number;
  entryTime: Date;
  exitPrice?: number;
  exitTime?: Date;
  quantity: number;
  profitLoss?: number;
  profitLossPercent?: number;
  reason: string;
  riskRewardRatio: number;
  tradingSignal: TradeSignal;
}

export interface TradingSession {
  sessionId: string;
  date: Date;
  tradesExecuted: Trade[];
  totalGainLoss: number;
  winRate: number;
  averageRiskRewardRatio: number;
  newsEventsImpact: NewsItem[];
  politicalEventsImpact: PoliticalEvent[];
  notes: string;
}
