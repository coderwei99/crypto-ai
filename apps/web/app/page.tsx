"use client";

import { useState, useEffect } from "react";

interface PriceData {
  price: number;
  bid: number;
  ask: number;
  volume: number;
  timestamp: number;
}

interface OHLCVItem {
  time: string;
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface AIPredictionData {
  priceRange: {
    low: number;
    high: number;
    target: number;
  };
  confidence: number;
  summary: string;
  keyFactors: string[];
  riskLevel: "low" | "medium" | "high";
  recommendation: "buy" | "sell" | "hold";
}

export default function Home() {
  const [priceData, setPriceData] = useState<PriceData | null>(null);
  const [ohlcvData, setOhlcvData] = useState<OHLCVItem[]>([]);
  const [aiPrediction, setAiPrediction] = useState<AIPredictionData | null>(
    null,
  );
  const [predictionLoading, setPredictionLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);

  // Load dark mode preference from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDark(true);
    } else if (
      savedTheme === null &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      setIsDark(true);
    }
  }, []);

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  // Theme styles
  const theme = {
    bg: isDark ? "#1a1a1a" : "#ffffff",
    text: isDark ? "#e5e5e5" : "#000000",
    textSecondary: isDark ? "#a3a3a3" : "#666666",
    border: isDark ? "#404040" : "#dddddd",
    headerBg: isDark ? "#2a2a2a" : "#f5f5f5",
    rowAltBg: isDark ? "#242424" : "#f9f9f9",
    shadow: isDark ? "0 2px 4px rgba(0,0,0,0.5)" : "0 2px 4px rgba(0,0,0,0.1)",
    error: isDark ? "#ff6b6b" : "#dc2626",
    success: isDark ? "#51cf66" : "#16a34a",
    warning: isDark ? "#ffd43b" : "#f59e0b",
    predictionBg: isDark ? "#2d2d2d" : "#f8f9fa",
  };

  useEffect(() => {
    async function fetchBTCPrice() {
      try {
        setLoading(true);
        const response = await fetch("/api/btc-price");
        const data = await response.json();

        if (response.ok) {
          setPriceData(data);
        } else {
          setError(data.error || "获取价格失败");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "获取价格失败");
      } finally {
        setLoading(false);
      }
    }

    async function fetchOHLCVData() {
      try {
        console.log("🎯 开始获取 BTC/USDT K 线数据...\n");

        const response = await fetch(
          "/api/ohlcv?symbol=BTC/USDT&timeframe=5m&limit=20",
        );
        const result = await response.json();

        if (result.success) {
          console.log(`\n📊 ${result.symbol} K 线数据 (${result.timeframe}):`);
          console.log(`共获取 ${result.count} 条数据\n`);

          console.table(result.data);

          console.log("\n原始数据：");
          console.log(result.data);

          console.log("\n✅ K 线数据获取完成");

          setOhlcvData(result.data);
        } else {
          console.error("❌ 获取 K 线数据失败:", result.error);
        }
      } catch (err) {
        console.error("❌ 请求出错:", err);
      }
    }

    async function testAI() {
      try {
        console.log("\n🤖 开始测试 AI 接口...\n");

        const response = await fetch("/api/ai/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            prompt: "用一句话介绍比特币",
            provider: "gemini",
            model: "gemini-2.5-flash",
          }),
        });

        const result = await response.json();

        if (result.success) {
          console.log("\n✅ AI 响应成功:\n");
          console.log(`Provider: ${result.data.provider}`);
          console.log(`Model: ${result.data.model}`);
          console.log(`Duration: ${result.data.duration}ms`);
          console.log(`Tokens: ${result.data.usage.totalTokens}`);
          console.log(`\n📝 AI 回复:\n${result.data.text}\n`);
        } else {
          console.error("❌ AI 调用失败:", result.error);
          if (result.hint) {
            console.log(`💡 提示: ${result.hint}`);
          }
        }
      } catch (err) {
        console.error("❌ AI 请求出错:", err);
      }
    }

    fetchBTCPrice();
    fetchOHLCVData();
    // testAI();
  }, []);

  // AI Price Prediction function
  const generateAIPrediction = async (
    timeHorizon: "1h" | "4h" | "24h" | "7d" | "30d" = "24h",
  ) => {
    try {
      setPredictionLoading(true);
      console.log(`🔮 开始AI价格预测 (${timeHorizon})...`);

      const response = await fetch("/api/ai/price-prediction", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          symbol: "BTC/USDT",
          timeHorizon,
          provider: "custom", // 使用 VVEAI 自定义模型
          exchange: "okx",
        }),
      });

      const result = await response.json();

      if (result.success && result.prediction) {
        console.log("✅ AI 预测完成:", result.prediction);
        setAiPrediction(result.prediction);
      } else {
        console.error("❌ AI 预测失败:", result.error);
        setError(result.error || "AI预测失败");
      }
    } catch (err) {
      console.error("❌ AI 预测请求出错:", err);
      setError(err instanceof Error ? err.message : "AI预测请求失败");
    } finally {
      setPredictionLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: theme.bg,
        color: theme.text,
        minHeight: "100vh",
        transition: "background-color 0.3s, color 0.3s",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <h1 style={{ margin: 0 }}>BTC 行情数据</h1>
        <button
          onClick={() => setIsDark(!isDark)}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            backgroundColor: theme.headerBg,
            color: theme.text,
            border: `1px solid ${theme.border}`,
            borderRadius: "8px",
            cursor: "pointer",
            transition: "all 0.3s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          {isDark ? "🌞 浅色模式" : "🌙 暗黑模式"}
        </button>
      </div>

      {loading && <p>加载中...</p>}
      {error && <p style={{ color: theme.error }}>错误: {error}</p>}

      {/* Real-time price table */}
      {priceData && (
        <div style={{ marginBottom: "40px" }}>
          <h2 style={{ marginBottom: "15px" }}>实时价格 (BTC/USDT)</h2>
          <table
            style={{
              borderCollapse: "collapse",
              width: "100%",
              maxWidth: "800px",
              boxShadow: theme.shadow,
            }}
          >
            <thead>
              <tr style={{ backgroundColor: theme.headerBg }}>
                <th
                  style={{
                    border: `1px solid ${theme.border}`,
                    padding: "12px",
                    textAlign: "left",
                  }}
                >
                  指标
                </th>
                <th
                  style={{
                    border: `1px solid ${theme.border}`,
                    padding: "12px",
                    textAlign: "right",
                  }}
                >
                  价格
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  style={{
                    border: `1px solid ${theme.border}`,
                    padding: "12px",
                  }}
                >
                  最新价
                </td>
                <td
                  style={{
                    border: `1px solid ${theme.border}`,
                    padding: "12px",
                    textAlign: "right",
                    fontWeight: "bold",
                  }}
                >
                  $
                  {priceData.price.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </td>
              </tr>
              <tr style={{ backgroundColor: theme.rowAltBg }}>
                <td
                  style={{
                    border: `1px solid ${theme.border}`,
                    padding: "12px",
                  }}
                >
                  买入价
                </td>
                <td
                  style={{
                    border: `1px solid ${theme.border}`,
                    padding: "12px",
                    textAlign: "right",
                  }}
                >
                  $
                  {priceData.bid.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    border: `1px solid ${theme.border}`,
                    padding: "12px",
                  }}
                >
                  卖出价
                </td>
                <td
                  style={{
                    border: `1px solid ${theme.border}`,
                    padding: "12px",
                    textAlign: "right",
                  }}
                >
                  $
                  {priceData.ask.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </td>
              </tr>
              <tr style={{ backgroundColor: theme.rowAltBg }}>
                <td
                  style={{
                    border: `1px solid ${theme.border}`,
                    padding: "12px",
                  }}
                >
                  24h成交量
                </td>
                <td
                  style={{
                    border: `1px solid ${theme.border}`,
                    padding: "12px",
                    textAlign: "right",
                  }}
                >
                  {priceData.volume.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}{" "}
                  BTC
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    border: `1px solid ${theme.border}`,
                    padding: "12px",
                  }}
                >
                  更新时间
                </td>
                <td
                  style={{
                    border: `1px solid ${theme.border}`,
                    padding: "12px",
                    textAlign: "right",
                  }}
                >
                  {new Date(priceData.timestamp).toLocaleString("zh-CN")}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* K-line data table */}
      {ohlcvData.length > 0 && (
        <div>
          <h2 style={{ marginBottom: "15px" }}>K线数据 (5分钟)</h2>
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                borderCollapse: "collapse",
                width: "100%",
                minWidth: "800px",
                boxShadow: theme.shadow,
              }}
            >
              <thead>
                <tr style={{ backgroundColor: theme.headerBg }}>
                  <th
                    style={{
                      border: `1px solid ${theme.border}`,
                      padding: "12px",
                      textAlign: "left",
                    }}
                  >
                    时间
                  </th>
                  <th
                    style={{
                      border: `1px solid ${theme.border}`,
                      padding: "12px",
                      textAlign: "right",
                    }}
                  >
                    开盘价
                  </th>
                  <th
                    style={{
                      border: `1px solid ${theme.border}`,
                      padding: "12px",
                      textAlign: "right",
                    }}
                  >
                    最高价
                  </th>
                  <th
                    style={{
                      border: `1px solid ${theme.border}`,
                      padding: "12px",
                      textAlign: "right",
                    }}
                  >
                    最低价
                  </th>
                  <th
                    style={{
                      border: `1px solid ${theme.border}`,
                      padding: "12px",
                      textAlign: "right",
                    }}
                  >
                    收盘价
                  </th>
                  <th
                    style={{
                      border: `1px solid ${theme.border}`,
                      padding: "12px",
                      textAlign: "right",
                    }}
                  >
                    成交量
                  </th>
                </tr>
              </thead>
              <tbody>
                {[...ohlcvData].reverse().map((item, index) => (
                  <tr
                    key={item.timestamp}
                    style={{
                      backgroundColor:
                        index % 2 === 0 ? theme.bg : theme.rowAltBg,
                    }}
                  >
                    <td
                      style={{
                        border: `1px solid ${theme.border}`,
                        padding: "12px",
                      }}
                    >
                      {item.time}
                    </td>
                    <td
                      style={{
                        border: `1px solid ${theme.border}`,
                        padding: "12px",
                        textAlign: "right",
                      }}
                    >
                      $
                      {item.open.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </td>
                    <td
                      style={{
                        border: `1px solid ${theme.border}`,
                        padding: "12px",
                        textAlign: "right",
                        color: theme.success,
                      }}
                    >
                      $
                      {item.high.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </td>
                    <td
                      style={{
                        border: `1px solid ${theme.border}`,
                        padding: "12px",
                        textAlign: "right",
                        color: theme.error,
                      }}
                    >
                      $
                      {item.low.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </td>
                    <td
                      style={{
                        border: `1px solid ${theme.border}`,
                        padding: "12px",
                        textAlign: "right",
                        fontWeight: "500",
                      }}
                    >
                      $
                      {item.close.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </td>
                    <td
                      style={{
                        border: `1px solid ${theme.border}`,
                        padding: "12px",
                        textAlign: "right",
                      }}
                    >
                      {item.volume.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* AI Price Prediction Section */}
      <div style={{ marginTop: "40px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <h2 style={{ margin: 0 }}>AI 价格预测</h2>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <select
              id="timeHorizon"
              defaultValue="24h"
              style={{
                padding: "8px 12px",
                fontSize: "14px",
                backgroundColor: theme.headerBg,
                color: theme.text,
                border: `1px solid ${theme.border}`,
                borderRadius: "6px",
                cursor: "pointer",
              }}
              onChange={(e) => {
                const value = e.target.value as
                  | "1h"
                  | "4h"
                  | "24h"
                  | "7d"
                  | "30d";
                generateAIPrediction(value);
              }}
            >
              <option value="1h">1小时</option>
              <option value="4h">4小时</option>
              <option value="24h">24小时</option>
              <option value="7d">7天</option>
              <option value="30d">30天</option>
            </select>
            <button
              onClick={() => generateAIPrediction()}
              disabled={predictionLoading}
              style={{
                padding: "10px 20px",
                fontSize: "14px",
                backgroundColor: predictionLoading
                  ? theme.border
                  : theme.success,
                color: isDark ? "#000" : "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: predictionLoading ? "not-allowed" : "pointer",
                transition: "all 0.3s",
                fontWeight: "500",
              }}
            >
              {predictionLoading ? "预测中..." : "🔮 生成预测"}
            </button>
          </div>
        </div>

        {aiPrediction && (
          <div
            style={{
              backgroundColor: theme.predictionBg,
              padding: "20px",
              borderRadius: "12px",
              boxShadow: theme.shadow,
              border: `1px solid ${theme.border}`,
            }}
          >
            {/* Price Range Display */}
            <div style={{ marginBottom: "20px" }}>
              <h3 style={{ margin: "0 0 15px 0", color: theme.text }}>
                预测价格区间
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                  gap: "15px",
                }}
              >
                <div
                  style={{
                    backgroundColor: theme.bg,
                    padding: "15px",
                    borderRadius: "8px",
                    textAlign: "center",
                    border: `1px solid ${theme.border}`,
                  }}
                >
                  <div
                    style={{
                      fontSize: "12px",
                      color: theme.textSecondary,
                      marginBottom: "5px",
                    }}
                  >
                    最低价
                  </div>
                  <div
                    style={{
                      fontSize: "18px",
                      fontWeight: "bold",
                      color: theme.error,
                    }}
                  >
                    $
                    {aiPrediction.priceRange.low.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: theme.bg,
                    padding: "15px",
                    borderRadius: "8px",
                    textAlign: "center",
                    border: `1px solid ${theme.border}`,
                  }}
                >
                  <div
                    style={{
                      fontSize: "12px",
                      color: theme.textSecondary,
                      marginBottom: "5px",
                    }}
                  >
                    目标价
                  </div>
                  <div
                    style={{
                      fontSize: "20px",
                      fontWeight: "bold",
                      color: theme.text,
                    }}
                  >
                    $
                    {aiPrediction.priceRange.target.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: theme.bg,
                    padding: "15px",
                    borderRadius: "8px",
                    textAlign: "center",
                    border: `1px solid ${theme.border}`,
                  }}
                >
                  <div
                    style={{
                      fontSize: "12px",
                      color: theme.textSecondary,
                      marginBottom: "5px",
                    }}
                  >
                    最高价
                  </div>
                  <div
                    style={{
                      fontSize: "18px",
                      fontWeight: "bold",
                      color: theme.success,
                    }}
                  >
                    $
                    {aiPrediction.priceRange.high.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Confidence and Recommendation */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "15px",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  backgroundColor: theme.bg,
                  padding: "15px",
                  borderRadius: "8px",
                  border: `1px solid ${theme.border}`,
                }}
              >
                <div
                  style={{
                    fontSize: "12px",
                    color: theme.textSecondary,
                    marginBottom: "5px",
                  }}
                >
                  置信度
                </div>
                <div style={{ fontSize: "16px", fontWeight: "bold" }}>
                  {aiPrediction.confidence}%
                </div>
                <div
                  style={{
                    width: "100%",
                    height: "6px",
                    backgroundColor: theme.border,
                    borderRadius: "3px",
                    marginTop: "8px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${aiPrediction.confidence}%`,
                      height: "100%",
                      backgroundColor:
                        aiPrediction.confidence > 70
                          ? theme.success
                          : aiPrediction.confidence > 40
                            ? theme.warning
                            : theme.error,
                      transition: "width 0.3s ease",
                    }}
                  />
                </div>
              </div>
              <div
                style={{
                  backgroundColor: theme.bg,
                  padding: "15px",
                  borderRadius: "8px",
                  border: `1px solid ${theme.border}`,
                }}
              >
                <div
                  style={{
                    fontSize: "12px",
                    color: theme.textSecondary,
                    marginBottom: "5px",
                  }}
                >
                  操作建议
                </div>
                <div
                  style={{
                    fontSize: "16px",
                    fontWeight: "bold",
                    color:
                      aiPrediction.recommendation === "buy"
                        ? theme.success
                        : aiPrediction.recommendation === "sell"
                          ? theme.error
                          : theme.warning,
                  }}
                >
                  {aiPrediction.recommendation === "buy"
                    ? "📈 买入"
                    : aiPrediction.recommendation === "sell"
                      ? "📉 卖出"
                      : "⏸️ 持有"}
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: theme.textSecondary,
                    marginTop: "5px",
                  }}
                >
                  风险级别:{" "}
                  {aiPrediction.riskLevel === "low"
                    ? "低"
                    : aiPrediction.riskLevel === "medium"
                      ? "中"
                      : "高"}
                </div>
              </div>
            </div>

            {/* Summary */}
            <div style={{ marginBottom: "20px" }}>
              <h4
                style={{
                  margin: "0 0 10px 0",
                  fontSize: "14px",
                  color: theme.textSecondary,
                }}
              >
                分析摘要
              </h4>
              <p style={{ margin: 0, lineHeight: "1.6", fontSize: "14px" }}>
                {aiPrediction.summary}
              </p>
            </div>

            {/* Key Factors */}
            <div>
              <h4
                style={{
                  margin: "0 0 10px 0",
                  fontSize: "14px",
                  color: theme.textSecondary,
                }}
              >
                关键影响因素
              </h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {aiPrediction.keyFactors.map((factor, index) => (
                  <span
                    key={index}
                    style={{
                      backgroundColor: theme.headerBg,
                      color: theme.text,
                      padding: "6px 12px",
                      borderRadius: "15px",
                      fontSize: "12px",
                      border: `1px solid ${theme.border}`,
                    }}
                  >
                    {factor}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
