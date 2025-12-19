'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [price, setPrice] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBTCPrice() {
      try {
        setLoading(true);
        const response = await fetch('/api/btc-price');
        const data = await response.json();

        if (response.ok) {
          setPrice(data.price);
        } else {
          setError(data.error || '获取价格失败');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : '获取价格失败');
      } finally {
        setLoading(false);
      }
    }

    async function fetchOHLCVData() {
      try {
        console.log('🎯 开始获取 BTC/USDT K 线数据...\n');

        const response = await fetch('/api/ohlcv?symbol=BTC/USDT&timeframe=1h&limit=20');
        const result = await response.json();

        if (result.success) {
          console.log(`\n📊 ${result.symbol} K 线数据 (${result.timeframe}):`);
          console.log(`共获取 ${result.count} 条数据\n`);

          console.table(result.data);

          console.log('\n原始数据：');
          console.log(result.data);

          console.log('\n✅ K 线数据获取完成');
        } else {
          console.error('❌ 获取 K 线数据失败:', result.error);
        }
      } catch (err) {
        console.error('❌ 请求出错:', err);
      }
    }

    fetchBTCPrice();
    fetchOHLCVData();
  }, []);

  return (
    <div>
      <h1>BTC Price</h1>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {price && <p>${price}</p>}
    </div>
  );
}
