'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useAppSelector } from '@/lib/hooks';
import { User, Bell, Shield, Key, Mail, Globe, Monitor } from 'lucide-react';

export default function SettingsPage() {
  const user = useAppSelector((state) => state.auth.user);

  const item = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.05 } } }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-4xl font-black tracking-tighter">SETTINGS</h1>
        <p className="text-foreground/40 font-bold tracking-widest text-xs mt-1 uppercase">Infrastructure configuration</p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="bg-foreground/5 p-1 border-2 border-foreground/10 h-12 w-full justify-start gap-2">
          <TabsTrigger value="profile" className="data-[state=active]:bg-foreground data-[state=active]:text-background font-black text-[10px] tracking-widest uppercase h-full px-6 transition-all">
            <User className="w-3 h-3 mr-2" /> Profile
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-foreground data-[state=active]:text-background font-black text-[10px] tracking-widest uppercase h-full px-6 transition-all">
            <Bell className="w-3 h-3 mr-2" /> Notifications
          </TabsTrigger>
          <TabsTrigger value="security" className="data-[state=active]:bg-foreground data-[state=active]:text-background font-black text-[10px] tracking-widest uppercase h-full px-6 transition-all">
            <Shield className="w-3 h-3 mr-2" /> Security
          </TabsTrigger>
        </TabsList>

        <motion.div variants={item} className="mt-8">
          <TabsContent value="profile" className="space-y-6">
            <Card className="border-2 border-foreground/10">
              <CardHeader>
                <CardTitle className="text-xl font-black tracking-tighter">IDENTITY</CardTitle>
                <CardDescription className="text-[10px] font-bold tracking-widest uppercase">Personal operator profile</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6 pb-6 border-b-2 border-foreground/5">
                  <div className="w-20 h-20 bg-foreground text-background flex items-center justify-center text-3xl font-black rounded-sm">
                    {user?.name?.[0] || 'G'}
                  </div>
                  <div className="space-y-2">
                    <Button variant="outline" className="border-2 font-black text-[10px] tracking-widest uppercase h-8">Change Avatar</Button>
                    <p className="text-[10px] font-bold text-foreground/40 uppercase">JPG, PNG OR SVG. MAX 1MB.</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="grid gap-2">
                    <Label className="font-black text-[10px] tracking-widest uppercase">Full Name</Label>
                    <Input defaultValue={user?.name || ''} className="border-2 border-foreground/10 focus:border-foreground font-bold" />
                  </div>
                  <div className="grid gap-2">
                    <Label className="font-black text-[10px] tracking-widest uppercase">Email Address</Label>
                    <Input defaultValue={user?.email || ''} className="border-2 border-foreground/10 focus:border-foreground font-bold" disabled />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="bg-foreground/5 py-4 border-t-2 border-foreground/10">
                <Button className="bg-foreground text-background font-black tracking-widest text-[10px] uppercase ml-auto">Update Profile</Button>
              </CardFooter>
            </Card>

            <Card className="border-2 border-foreground/10">
              <CardHeader>
                <CardTitle className="text-xl font-black tracking-tighter">REGIONAL SETTINGS</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-foreground/40" />
                    <div>
                      <p className="text-sm font-black tracking-tight">Timezone</p>
                      <p className="text-[10px] font-bold text-foreground/40 uppercase">Standard system time</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="border-2 font-black">UTC +00:00</Badge>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card className="border-2 border-foreground/10">
              <CardHeader>
                <CardTitle className="text-xl font-black tracking-tighter">ALERT PREFERENCES</CardTitle>
                <CardDescription className="text-[10px] font-bold tracking-widest uppercase">Manage system broadcast channels</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { title: "Security Alerts", desc: "Pulse checks and breach attempts", icon: Shield },
                  { title: "Network Status", icon: Monitor, desc: "System uptime and latency warnings" },
                  { title: "Data Reports", icon: Mail, desc: "Weekly analytics summaries" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border-2 border-foreground/5 rounded-sm hover:border-foreground/20 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-foreground/5 rounded-sm">
                        <item.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-black tracking-tight">{item.title}</p>
                        <p className="text-[10px] font-bold text-foreground/40 uppercase">{item.desc}</p>
                      </div>
                    </div>
                    <div className="h-6 w-11 bg-foreground rounded-full p-1 relative cursor-pointer">
                      <div className="h-4 w-4 bg-background rounded-full absolute right-1" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card className="border-2 border-foreground/10">
              <CardHeader>
                <CardTitle className="text-xl font-black tracking-tighter">AUTHENTICATION</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-2">
                  <Label className="font-black text-[10px] tracking-widest uppercase">Current Password</Label>
                  <Input type="password" placeholder="••••••••" className="border-2 border-foreground/10 focus:border-foreground" />
                </div>
                <div className="grid gap-2">
                  <Label className="font-black text-[10px] tracking-widest uppercase">New Password</Label>
                  <Input type="password" placeholder="••••••••" className="border-2 border-foreground/10 focus:border-foreground" />
                </div>
                <Button className="bg-foreground text-background font-black tracking-widest text-[10px] uppercase">Rotate Credentials</Button>
              </CardContent>
            </Card>
            
            <Card className="border-2 border-foreground/40 bg-foreground text-background">
              <CardHeader>
                <CardTitle className="text-xl font-black tracking-tighter">TWO-FACTOR AUTH</CardTitle>
                <CardDescription className="text-background/60 text-[10px] font-bold tracking-widest uppercase">Highest security clearance</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-bold leading-relaxed mb-6">
                  Enable hardware-based security keys to prevent unauthorized access to your BW.CORE account.
                </p>
                <Button variant="outline" className="w-full border-2 border-background font-black text-[10px] tracking-widest uppercase bg-transparent text-background hover:bg-background hover:text-foreground">Enable 2FA Protection</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </motion.div>
      </Tabs>
    </motion.div>
  );
}
