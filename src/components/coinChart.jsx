import { Line } from "react-chartjs-2";
import { useState, useEffect } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale,
} from "chart.js";
import "chartjs-adapter-date-fns";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale
);

const API_URL = import.meta.env.VITE_COIN_API_URL;

const CoinChart = ({ coinId }) => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const url = `${API_URL}/${coinId}/market_chart?vs_currency=usd&days=7`;
        console.log("FETCH URL:", url);

        const res = await fetch(url);
        const data = await res.json();

        if (!data.prices) {
          console.log("No prices returned:", data);
          return;
        }

        const prices = data.prices.map(([timestamp, price]) => ({
          x: timestamp,
          y: price,
        }));

        setChartData({
          datasets: [
            {
              label: "Price (USD)",
              data: prices,
              borderColor: "#007bff",
              tension: 0.4,
              pointRadius: 0,
            },
          ],
        });

        setLoading(false);
      } catch (error) {
        console.error("Error fetching chart:", error);
      }
    };

    if (coinId) fetchPrices(); // only fetch when ID is valid
  }, [coinId]);

  if (loading) return <p>Loading Chart...</p>;

  return (
    <div style={{ marginTop: "30px" }}>
      <Line
        data={chartData}
        options={{
          responsive: true,
          plugins: {
            legend: { display: false },
            tooltip: { mode: "index", intersect: false },
          },
          scales: {
            x: {
              type: "time",
              time: { unit: "day" },
              ticks: { maxTicksLimit: 7, autoSkip: true },
            },
            y: {
              ticks: {
                callback: (value) => `$${value.toLocaleString()}`,
              },
            },
          },
        }}
      />
    </div>
  );
};

export default CoinChart;
