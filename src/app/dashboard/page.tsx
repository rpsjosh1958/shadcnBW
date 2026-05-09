'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  BarChart, Bar, Cell 
} from 'recharts';
import { 
  ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent 
} from "@/components/ui/chart";
import { 
  DollarSign, Activity, CreditCard, Users,
  Plus, Download, Filter 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from "@/components/ui/table";

const areaData = [
  { month: 'Jan', value: 2400 },
  { month: 'Feb', value: 1398 },
  { month: 'Mar', value: 9800 },
  { month: 'Apr', value: 3908 },
  { month: 'May', value: 4800 },
  { month: 'Jun', value: 3800 },
  { month: 'Jul', value: 4300 },
];

const barData = [
  { name: 'A', value: 400 },
  { name: 'B', value: 300 },
  { name: 'C', value: 200 },
  { name: 'D', value: 278 },
  { name: 'E', value: 189 },
  { name: 'F', value: 239 },
  { name: 'G', value: 349 },
];

const recentTransactions = [
  { id: '1', user: 'Liam Johnson', amount: '$250.00', status: 'Fulfilled', date: '2024-03-01' },
  { id: '2', user: 'Olivia Smith', amount: '$150.00', status: 'Declined', date: '2024-03-02' },
  { id: '3', user: 'Noah Williams', amount: '$350.00', status: 'Fulfilled', date: '2024-03-03' },
  { id: '4', user: 'Emma Brown', amount: '$450.00', status: 'Pending', date: '2024-03-04' },
];

const chartConfig = {
  value: {
    label: "Progress",
    color: "var(--foreground)",
  },
} satisfies ChartConfig;

export default function DashboardPage() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black tracking-tighter">OVERVIEW</h1>
          <p className="text-foreground/40 font-bold tracking-widest text-xs mt-1 uppercase">Real-time system monitoring</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-2 font-bold tracking-widest text-xs h-10 px-6 hover:bg-foreground hover:text-background transition-all">
            <Download className="w-4 h-4 mr-2" /> EXPORT
          </Button>
          <Button className="bg-foreground text-background font-bold tracking-widest text-xs h-10 px-6 hover:bg-foreground/90 transition-all">
            <Plus className="w-4 h-4 mr-2" /> NEW REPORT
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'TOTAL REVENUE', value: '$45,231.89', change: '+20.1%', icon: DollarSign },
          { label: 'SUBSCRIPTIONS', value: '+2350', change: '+180.1%', icon: Users },
          { label: 'SALES', value: '+12,234', change: '+19%', icon: CreditCard },
          { label: 'ACTIVE NOW', value: '+573', change: '+201', icon: Activity },
        ].map((stat, i) => (
          <motion.div key={i} variants={item}>
            <Card className="border-2 border-foreground/10 hover:border-foreground/30 transition-all cursor-default group overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <stat.icon size={40} strokeWidth={3} />
              </div>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-[10px] font-black tracking-[0.2em] text-foreground/40">{stat.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-black tracking-tighter">{stat.value}</div>
                <p className="text-[10px] font-bold text-foreground/40 mt-1 flex items-center">
                  <span className="text-foreground font-black mr-1">{stat.change}</span> FROM LAST MONTH
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <motion.div variants={item} className="lg:col-span-4">
          <Card className="border-2 border-foreground/10 overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-black tracking-tighter">PERFORMANCE</CardTitle>
                <CardDescription className="font-bold text-[10px] tracking-widest uppercase">Monthly progress metrics</CardDescription>
              </div>
              <Badge variant="outline" className="border-2 font-black">2024</Badge>
            </CardHeader>
            <CardContent className="pt-4">
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <AreaChart data={areaData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--foreground)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--foreground)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'currentColor', fontSize: 10, fontWeight: 700 }}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'currentColor', fontSize: 10, fontWeight: 700 }}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="var(--foreground)" 
                    strokeWidth={4}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                    animationDuration={2000}
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item} className="lg:col-span-3">
          <Card className="border-2 border-foreground/10 h-full flex flex-col">
            <CardHeader>
              <CardTitle className="text-xl font-black tracking-tighter">DISTRIBUTION</CardTitle>
              <CardDescription className="font-bold text-[10px] tracking-widest uppercase">Resource allocation</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-center">
              <ChartContainer config={chartConfig} className="h-[200px] w-full">
                <BarChart data={barData}>
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {barData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={index % 2 === 0 ? 'var(--foreground)' : 'rgba(0,0,0,0.1)'} 
                      />
                    ))}
                  </Bar>
                  <ChartTooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} content={<ChartTooltipContent />} />
                </BarChart>
              </ChartContainer>
              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-tight">SYSTEM UPTIME</span>
                  <span className="text-xs font-black">99.9%</span>
                </div>
                <div className="w-full h-2 bg-foreground/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '99.9%' }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="h-full bg-foreground"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-tight">STORAGE USED</span>
                  <span className="text-xs font-black">78.2%</span>
                </div>
                <div className="w-full h-2 bg-foreground/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '78.2%' }}
                    transition={{ duration: 1.5, delay: 0.7 }}
                    className="h-full bg-foreground"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={item}>
        <Card className="border-2 border-foreground/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-black tracking-tighter">RECENT TRANSACTIONS</CardTitle>
              <CardDescription className="font-bold text-[10px] tracking-widest uppercase">Verified system activity</CardDescription>
            </div>
            <Button variant="ghost" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-b-2 border-foreground/10 hover:bg-transparent">
                  <TableHead className="font-black text-foreground text-xs tracking-widest">CUSTOMER</TableHead>
                  <TableHead className="font-black text-foreground text-xs tracking-widest">STATUS</TableHead>
                  <TableHead className="font-black text-foreground text-xs tracking-widest">DATE</TableHead>
                  <TableHead className="text-right font-black text-foreground text-xs tracking-widest">AMOUNT</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentTransactions.map((tx) => (
                  <TableRow key={tx.id} className="border-b-2 border-foreground/5 hover:bg-foreground/5 transition-colors">
                    <TableCell className="font-bold tracking-tight">{tx.user}</TableCell>
                    <TableCell>
                      <Badge variant={tx.status === 'Fulfilled' ? 'default' : tx.status === 'Declined' ? 'destructive' : 'secondary'} className="font-black text-[10px] tracking-widest px-2 py-0.5 rounded-sm">
                        {tx.status.toUpperCase()}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-foreground/60 font-medium text-xs tracking-tighter">{tx.date}</TableCell>
                    <TableCell className="text-right font-black tracking-tight">{tx.amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
