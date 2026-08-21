"use client";

import { useState, useMemo } from "react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
} from "recharts";
import { Card, MetricCard, ChartCard, TimeframeToggle, StatusDot } from "@/components/ui/Card";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { Badge } from "@/components/ui/Badge";
import {
  Stagger,
  StaggerItem,
  FadeIn,
  MotionButton,
  motion,
  springGlass,
} from "@/components/motion";

// Sample analytics data
const PERFORMANCE_DATA = [
  { date: "Jan 1", cumulative: 100, daily: 0.5, volatility: 2.1 },
  { date: "Jan 8", cumulative: 102.1, daily: 0.8, volatility: 2.3 },
  { date: "Jan 15", cumulative: 105.4, daily: 0.9, volatility: 2.8 },
  { date: "Jan 22", cumulative: 103.2, daily: -0.6, volatility: 3.2 },
  { date: "Jan 29", cumulative: 108.7, daily: 1.2, volatility: 2.5 },
  { date: "Feb 5", cumulative: 112.3, daily: 1.1, volatility: 2.1 },
  { date: "Feb 12", cumulative: 115.8, daily: 0.9, volatility: 2.0 },
  { date: "Feb 19", cumulative: 118.4, daily: 0.7, volatility: 1.9 },
  { date: "Feb 26", cumulative: 121.6, daily: 0.8, volatility: 2.3 },
  { date: "Mar 5", cumulative: 125.2, daily: 1.0, volatility: 2.2 },
];

const RISK_METRICS_DATA = [
  { period: "Jan", sharpeRatio: 1.84, sortinoRatio: 2.61, maxDrawdown: -3.2 },
  { period: "Feb", sharpeRatio: 2.15, sortinoRatio: 3.02, maxDrawdown: -2.8 },
  { period: "Mar", sharpeRatio: 2.31, sortinoRatio: 3.24, maxDrawdown: -2.1 },
  { period: "Apr", sharpeRatio: 2.18, sortinoRatio: 3.15, maxDrawdown: -3.5 },
  { period: "May", sharpeRatio: 2.42, sortinoRatio: 3.41, maxDrawdown: -2.4 },
];

const CORRELATION_DATA = [
  { strategy: "Momentum", tech: 0.72, financials: 0.45, healthcare: 0.38 },
  { strategy: "Value", tech: 0.28, financials: 0.68, healthcare: 0.52 },
  { strategy: "Growth", tech: 0.85, financials: 0.32, healthcare: 0.61 },
  { strategy: "Dividend", tech: 0.15, financials: 0.75, healthcare: 0.58 },
];

const SECTOR_PERFORMANCE = [
  { name: "Technology", value: 28, color: "#60a5fa" },
  { name: "Financials", value: 22, color: "#34d399" },
  { name: "Healthcare", value: 18, color: "#f59e0b" },
  { name: "Energy", value: 15, color: "#ef4444" },
  { name: "Consumer", value: 12, color: "#8b5cf6" },
  { name: "Other", value: 5, color: "#6b7280" },
];

const RETURN_DISTRIBUTION = [
  { range: "< -5%", count: 2, frequency: 0.5 },
  { range: "-5% to 0%", count: 8, frequency: 2.1 },
  { range: "0% to 5%", count: 18, frequency: 4.8 },
  { range: "5% to 10%", count: 25, frequency: 6.7 },
  { range: "10% to 15%", count: 20, frequency: 5.3 },
  { range: "> 15%", count: 12, frequency: 3.2 },
];

const ROLLING_RETURNS = [
  { period: "1M", value: 8.2, benchmark: 5.1, alpha: 3.1 },
  { period: "3M", value: 14.5, benchmark: 8.3, alpha: 6.2 },
  { period: "6M", value: 21.3, benchmark: 12.5, alpha: 8.8 },
  { period: "YTD", value: 18.4, benchmark: 11.2, alpha: 7.2 },
  { period: "1Y", value: 24.7, benchmark: 15.3, alpha: 9.4 },
];

const FACTOR_ANALYSIS = [
  { factor: "Market", contribution: 12.5, exposure: 0.85 },
  { factor: "Momentum", contribution: 8.3, exposure: 0.62 },
  { factor: "Value", contribution: 5.2, exposure: 0.41 },
  { factor: "Quality", contribution: 3.8, exposure: 0.35 },
  { factor: "Size", contribution: 2.1, exposure: 0.18 },
  { factor: "Volatility", contribution: -1.4, exposure: -0.12 },
];

export default function AnalyticsDashboard() {
  const [timeframe, setTimeframe] = useState("1M");
  const [activeTab, setActiveTab] = useState("performance");

  const tabs = [
    { id: "performance", label: "Performance", icon: "show_chart" },
    { id: "risk", label: "Risk Metrics", icon: "warning" },
    { id: "correlations", label: "Correlations", icon: "grid_on" },
    { id: "factors", label: "Factor Analysis", icon: "analytics" },
  ];

  const performanceMetrics = useMemo(() => {
    const data = PERFORMANCE_DATA;
    if (data.length === 0) return { totalReturn: "0%", avgDaily: "0%", maxDD: "0%", sharpe: "0" };
    
    const totalReturn = ((data[data.length - 1].cumulative - 100) / 100 * 100).toFixed(2);
    const avgDaily = (data.reduce((sum, d) => sum + d.daily, 0) / data.length).toFixed(2);
    const maxDD = Math.min(...data.map(d => d.daily)).toFixed(2);
    const volatility = (Math.sqrt(data.reduce((sum, d) => sum + Math.pow(d.daily, 2), 0) / data.length)).toFixed(2);
    const sharpe = (avgDaily / volatility * Math.sqrt(252)).toFixed(2);

    return { totalReturn, avgDaily, maxDD, sharpe };
  }, []);

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-heading-lg font-bold text-on-surface">Analytics Dashboard</h1>
          <p className="text-body-sm text-on-surface-variant mt-1">Comprehensive portfolio analysis and insights</p>
        </div>
        <TimeframeToggle
          options={["1D", "1W", "1M", "YTD", "1Y"]}
          value={timeframe}
          onChange={setTimeframe}
        />
      </div>

      {/* Performance Metrics */}
      <motion.div 
        className="grid grid-cols-4 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={springGlass}
      >
        <MetricCard
          title="Total Return"
          value={`${performanceMetrics.totalReturn}%`}
          change="YTD Performance"
          icon="trending_up"
          positive={true}
        />
        <MetricCard
          title="Avg Daily Return"
          value={`${performanceMetrics.avgDaily}%`}
          change="Daily benchmark"
          icon="calendar_today"
          positive={true}
        />
        <MetricCard
          title="Sharpe Ratio"
          value={performanceMetrics.sharpe}
          change="Risk-adjusted return"
          icon="show_chart"
          positive={true}
        />
        <MetricCard
          title="Max Drawdown"
          value={performanceMetrics.maxDD}
          change="Worst daily loss"
          icon="trending_down"
          positive={false}
          warning={true}
        />
      </motion.div>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-outline-variant/30">
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
              activeTab === tab.id
                ? "border-primary text-primary"
                : "border-transparent text-on-surface-variant hover:text-on-surface"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MaterialIcon name={tab.icon} size={20} />
            <span className="text-label-md font-medium">{tab.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Performance Tab */}
      {activeTab === "performance" && (
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {/* Cumulative Returns Chart */}
          <ChartCard
            title="Cumulative Returns vs Benchmark"
            timeframeOptions={["1W", "1M", "3M", "YTD"]}
            timeframeValue={timeframe}
            onTimeframeChange={setTimeframe}
          >
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={PERFORMANCE_DATA}>
                <defs>
                  <linearGradient id="colorCumulative" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#e5e7eb" }}
                />
                <Area
                  type="monotone"
                  dataKey="cumulative"
                  stroke="#60a5fa"
                  fillOpacity={1}
                  fill="url(#colorCumulative)"
                  name="Fund"
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Daily Returns & Volatility */}
          <ChartCard
            title="Daily Returns & Volatility"
            timeframeOptions={["1W", "1M", "3M"]}
            timeframeValue={timeframe}
            onTimeframeChange={setTimeframe}
          >
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={PERFORMANCE_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="date" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#e5e7eb" }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="daily"
                  stroke="#34d399"
                  dot={false}
                  strokeWidth={2}
                  name="Daily Return %"
                />
                <Line
                  type="monotone"
                  dataKey="volatility"
                  stroke="#f59e0b"
                  dot={false}
                  strokeWidth={2}
                  name="Volatility %"
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Rolling Returns Comparison */}
          <ChartCard title="Rolling Returns vs Benchmark">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ROLLING_RETURNS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="period" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#e5e7eb" }}
                />
                <Legend />
                <Bar dataKey="value" fill="#60a5fa" name="Fund" />
                <Bar dataKey="benchmark" fill="#9ca3af" name="Benchmark" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Return Distribution */}
          <div className="grid grid-cols-2 gap-6">
            <ChartCard title="Return Distribution">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={RETURN_DISTRIBUTION}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="range" stroke="#9ca3af" angle={-45} textAnchor="end" height={80} />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1f2937",
                      border: "1px solid #374151",
                      borderRadius: "8px",
                    }}
                    labelStyle={{ color: "#e5e7eb" }}
                  />
                  <Bar dataKey="frequency" fill="#8b5cf6" name="Frequency" />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Sector Performance">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={SECTOR_PERFORMANCE}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {SECTOR_PERFORMANCE.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1f2937",
                      border: "1px solid #374151",
                      borderRadius: "8px",
                    }}
                    labelStyle={{ color: "#e5e7eb" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </motion.div>
      )}

      {/* Risk Metrics Tab */}
      {activeTab === "risk" && (
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <ChartCard title="Risk Metrics Over Time">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={RISK_METRICS_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="period" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" yAxisId="left" />
                <YAxis stroke="#9ca3af" yAxisId="right" orientation="right" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#e5e7eb" }}
                />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="sharpeRatio"
                  stroke="#60a5fa"
                  strokeWidth={2}
                  name="Sharpe Ratio"
                />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="sortinoRatio"
                  stroke="#34d399"
                  strokeWidth={2}
                  name="Sortino Ratio"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="maxDrawdown"
                  stroke="#ef4444"
                  strokeWidth={2}
                  name="Max Drawdown %"
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Risk Metrics Cards */}
          <div className="grid grid-cols-3 gap-4">
            <Card className="p-5">
              <div className="flex items-start justify-between mb-3">
                <span className="text-label-md text-on-surface-variant">Value at Risk (95%)</span>
                <MaterialIcon name="trending_down" size={20} className="text-tertiary" />
              </div>
              <div className="text-heading-md font-bold text-on-surface">-2.34%</div>
              <div className="text-body-sm text-on-surface-variant mt-2">Daily loss threshold</div>
            </Card>

            <Card className="p-5">
              <div className="flex items-start justify-between mb-3">
                <span className="text-label-md text-on-surface-variant">Conditional VaR (95%)</span>
                <MaterialIcon name="warning" size={20} className="text-tertiary" />
              </div>
              <div className="text-heading-md font-bold text-on-surface">-3.12%</div>
              <div className="text-body-sm text-on-surface-variant mt-2">Expected shortfall</div>
            </Card>

            <Card className="p-5">
              <div className="flex items-start justify-between mb-3">
                <span className="text-label-md text-on-surface-variant">Var Ratio</span>
                <MaterialIcon name="calculate" size={20} className="text-secondary" />
              </div>
              <div className="text-heading-md font-bold text-on-surface">1.33</div>
              <div className="text-body-sm text-on-surface-variant mt-2">Risk concentration</div>
            </Card>
          </div>
        </motion.div>
      )}

      {/* Correlations Tab */}
      {activeTab === "correlations" && (
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <ChartCard title="Asset Class Correlations">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={CORRELATION_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="strategy" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#e5e7eb" }}
                />
                <Legend />
                <Bar dataKey="tech" fill="#60a5fa" name="Technology" />
                <Bar dataKey="financials" fill="#34d399" name="Financials" />
                <Bar dataKey="healthcare" fill="#f59e0b" name="Healthcare" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Correlation Matrix Info */}
          <Card className="p-5">
            <h3 className="text-title-md font-semibold text-on-surface mb-4">Correlation Insights</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-surface-container-low rounded-lg">
                <span className="text-body-sm text-on-surface">Tech-Financial Correlation</span>
                <Badge className="bg-secondary/20 text-secondary">0.45 (Moderate)</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-surface-container-low rounded-lg">
                <span className="text-body-sm text-on-surface">Tech-Healthcare Correlation</span>
                <Badge className="bg-secondary/20 text-secondary">0.52 (Moderate)</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-surface-container-low rounded-lg">
                <span className="text-body-sm text-on-surface">Financial-Healthcare Correlation</span>
                <Badge className="bg-tertiary/20 text-tertiary">0.68 (High)</Badge>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Factor Analysis Tab */}
      {activeTab === "factors" && (
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <ChartCard title="Factor Contributions to Returns">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={FACTOR_ANALYSIS}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 150, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis type="number" stroke="#9ca3af" />
                <YAxis dataKey="factor" type="category" stroke="#9ca3af" width={140} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#e5e7eb" }}
                />
                <Bar dataKey="contribution" fill="#60a5fa" name="Contribution %" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Factor Exposure Details */}
          <div className="grid grid-cols-2 gap-6">
            <Card className="p-5">
              <h3 className="text-title-md font-semibold text-on-surface mb-4">Factor Exposure</h3>
              <div className="space-y-4">
                {FACTOR_ANALYSIS.slice(0, 3).map((factor) => (
                  <div key={factor.factor}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-body-sm text-on-surface">{factor.factor}</span>
                      <span className="text-body-sm font-semibold text-on-surface">{factor.exposure.toFixed(2)}</span>
                    </div>
                    <div className="w-full bg-surface-container-low rounded-full h-2">
                      <motion.div
                        className="bg-primary rounded-full h-2"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.abs(factor.exposure) * 20}%` }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-5">
              <h3 className="text-title-md font-semibold text-on-surface mb-4">Factor Sensitivity</h3>
              <div className="space-y-4">
                {FACTOR_ANALYSIS.slice(3, 6).map((factor) => (
                  <div key={factor.factor}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-body-sm text-on-surface">{factor.factor}</span>
                      <Badge
                        className={
                          factor.contribution > 0
                            ? "bg-secondary/20 text-secondary"
                            : "bg-tertiary/20 text-tertiary"
                        }
                      >
                        {factor.contribution > 0 ? "+" : ""}{factor.contribution.toFixed(1)}%
                      </Badge>
                    </div>
                    <div className="w-full bg-surface-container-low rounded-full h-2">
                      <motion.div
                        className={
                          factor.contribution > 0
                            ? "bg-secondary rounded-full h-2"
                            : "bg-tertiary rounded-full h-2"
                        }
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.abs(factor.contribution) * 15}%` }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </motion.div>
      )}
    </div>
  );
}
