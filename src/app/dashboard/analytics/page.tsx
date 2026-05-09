'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, BarChart, Bar, Cell, 
  PieChart, Pie, ResponsiveContainer, Cell as PieCell,
  Tooltip
} from 'recharts';
import { 
  ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent 
} from "@/components/ui/chart";
import { Badge } from '@/components/ui/badge';
import { TrendingUp, ArrowUp, ArrowDown, Target, Zap, Clock } from 'lucide-react';

const performanceData = [
  { week: 'W1', desktop: 400, mobile: 240 },
  { week: 'W2', desktop: 300, mobile: 139 },
  { week: 'W3', desktop: 200, mobile: 980 },
  { week: 'W4', desktop: 278, mobile: 390 },
  { week: 'W5', desktop: 189, mobile: 480 },
  { week: 'W6', desktop: 239, mobile: 380 },
  { week: 'W7', desktop: 349, mobile: 430 },
];

const distributionData = [
  { name: 'Direct', value: 400 },
  { name: 'Organic', value: 300 },
  { name: 'Social', value: 200 },
  { name: 'Referral', value: 100 },
];

const PIE_COLORS = ['#000000', '#333333', '#666666', '#999999'];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--foreground)",
  },
  mobile: {
    label: "Mobile",
    color: "rgba(0,0,0,0.2)",
  },
} satisfies ChartConfig;

export default function AnalyticsPage() {
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-4xl font-black tracking-tighter">ANALYTICS</h1>
        <p className="text-foreground/40 font-bold tracking-widest text-xs mt-1 uppercase">Advanced behavioral intelligence</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          { label: 'CONVERSION RATE', value: '3.42%', trend: '+0.5%', icon: Target },
          { label: 'AVG. SESSION', value: '4m 32s', trend: '+12s', icon: Clock },
          { label: 'BOUNCE RATE', value: '42.1%', trend: '-2.4%', icon: Zap },
        ].map((stat, i) => (
          <motion.div key={i} variants={item}>
            <Card className="border-2 border-foreground/10 p-6 flex items-center justify-between group cursor-default">
              <div className="space-y-1">
                <p className="text-[10px] font-black tracking-[0.2em] text-foreground/40 uppercase">{stat.label}</p>
                <div className="text-3xl font-black tracking-tighter">{stat.value}</div>
                <div className="flex items-center gap-1 text-[10px] font-bold">
                  <span className="text-foreground">{stat.trend}</span>
                  <span className="text-foreground/30 uppercase">vs last period</span>
                </div>
              </div>
              <div className="bg-foreground/5 p-4 rounded-sm group-hover:bg-foreground group-hover:text-background transition-all">
                <stat.icon size={24} strokeWidth={2.5} />
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div variants={item}>
          <Card className="border-2 border-foreground/10 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-xl font-black tracking-tighter">TRAFFIC SOURCE COMPOSITION</CardTitle>
              <CardDescription className="text-[10px] font-bold tracking-widest uppercase">Multi-channel attribution</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorDesktop" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--foreground)" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="var(--foreground)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                  <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700 }} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area type="stepAfter" dataKey="desktop" stroke="var(--foreground)" strokeWidth={3} fill="url(#colorDesktop)" />
                  <Area type="stepAfter" dataKey="mobile" stroke="rgba(0,0,0,0.2)" strokeWidth={3} fill="transparent" />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="border-2 border-foreground/10 flex flex-col h-full">
            <CardHeader>
              <CardTitle className="text-xl font-black tracking-tighter">USER SEGMENTATION</CardTitle>
              <CardDescription className="text-[10px] font-bold tracking-widest uppercase">Direct vs Referral traffic</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex items-center justify-center p-0">
              <div className="h-[300px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={distributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={8}
                      dataKey="value"
                    >
                      {distributionData.map((entry, index) => (
                        <PieCell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} stroke="transparent" />
                      ))}
                    </Pie>
                    <Tooltip 
                      content={({ active, payload }) => {
                        if (active && payload && payload.length && payload[0]) {
                          const data = payload[0];
                          const name = data.name ? String(data.name).toUpperCase() : 'UNKNOWN';
                          const value = data.value !== undefined ? data.value : 0;
                          return (
                            <div className="bg-foreground text-background p-3 rounded-sm shadow-2xl">
                              <p className="text-[10px] font-black tracking-widest mb-1">{name}</p>
                              <p className="text-xl font-black tracking-tighter">{value}%</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-3xl font-black tracking-tighter">1,240</span>
                  <span className="text-[10px] font-bold text-foreground/40 uppercase">Total visits</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
