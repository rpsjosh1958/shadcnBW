'use client';

import { motion } from 'framer-motion';
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger 
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { MoreHorizontal, Plus, Search, UserPlus, Mail, Shield, CheckCircle2 } from 'lucide-react';

const users = [
  { id: '1', name: 'Alexander Black', email: 'alex@bw.core', role: 'Admin', status: 'Active', lastActive: '2 mins ago' },
  { id: '2', name: 'Sarah White', email: 'sarah@bw.core', role: 'Editor', status: 'Inactive', lastActive: '5 hours ago' },
  { id: '3', name: 'Marcus Gray', email: 'marcus@bw.core', role: 'Viewer', status: 'Active', lastActive: 'Just now' },
  { id: '4', name: 'Elena Silver', email: 'elena@bw.core', role: 'Admin', status: 'Pending', lastActive: 'N/A' },
  { id: '5', name: 'Julian Dark', email: 'julian@bw.core', role: 'Editor', status: 'Active', lastActive: '1 day ago' },
];

export default function UsersPage() {
  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.05 } } }}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tighter">USERS</h1>
          <p className="text-foreground/40 font-bold tracking-widest text-xs mt-1 uppercase">Directory of system operators</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
            <Input 
              placeholder="Filter users..." 
              className="pl-10 border-2 border-foreground/10 focus:border-foreground w-full md:w-[300px]"
            />
          </div>
          
          <Dialog>
            <DialogTrigger 
              render={
                <Button className="bg-foreground text-background font-black tracking-widest text-xs h-10 px-6 hover:bg-foreground/90 transition-all uppercase">
                  <UserPlus className="w-4 h-4 mr-2" /> Invite
                </Button>
              }
            />
            <DialogContent className="sm:max-w-[425px] border-4 border-foreground bg-background">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black tracking-tighter">INVITE OPERATOR</DialogTitle>
                <DialogDescription className="font-bold text-[10px] tracking-widest uppercase">
                  Grant access to the BW.CORE infrastructure
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name" className="font-black text-xs tracking-widest">FULL NAME</Label>
                  <Input id="name" placeholder="John Doe" className="border-2 border-foreground/20 focus:border-foreground" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email" className="font-black text-xs tracking-widest">EMAIL ADDRESS</Label>
                  <Input id="email" type="email" placeholder="john@example.com" className="border-2 border-foreground/20 focus:border-foreground" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="role" className="font-black text-xs tracking-widest">SYSTEM ROLE</Label>
                  <select className="flex h-10 w-full items-center justify-between rounded-sm border-2 border-foreground/20 bg-background px-3 py-2 text-sm font-bold focus:border-foreground outline-none appearance-none">
                    <option>Viewer</option>
                    <option>Editor</option>
                    <option>Administrator</option>
                  </select>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" className="w-full bg-foreground text-background font-black tracking-widest uppercase">Send Invitation</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <motion.div variants={item}>
        <Card className="border-2 border-foreground/10 overflow-hidden">
          <Table>
            <TableHeader className="bg-foreground/5">
              <TableRow className="hover:bg-transparent border-b-2 border-foreground/10">
                <TableHead className="w-[300px] font-black text-xs tracking-widest uppercase py-6">Operator</TableHead>
                <TableHead className="font-black text-xs tracking-widest uppercase">System Role</TableHead>
                <TableHead className="font-black text-xs tracking-widest uppercase">Status</TableHead>
                <TableHead className="font-black text-xs tracking-widest uppercase">Last Pulse</TableHead>
                <TableHead className="text-right font-black text-xs tracking-widest uppercase">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id} className="border-b-2 border-foreground/5 hover:bg-foreground/[0.02] transition-colors group">
                  <TableCell className="py-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10 border-2 border-foreground/10 group-hover:border-foreground transition-colors">
                        <AvatarFallback className="bg-foreground text-background font-black">{user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-black tracking-tight">{user.name}</span>
                        <span className="text-[10px] font-bold text-foreground/40 uppercase">{user.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Shield className="w-3 h-3 text-foreground/40" />
                      <span className="text-xs font-bold tracking-tight">{user.role}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={user.status === 'Active' ? 'default' : user.status === 'Pending' ? 'secondary' : 'outline'}
                      className="text-[9px] font-black tracking-[0.1em] px-2 py-0 rounded-sm"
                    >
                      {user.status.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs font-bold text-foreground/60">{user.lastActive}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="hover:bg-foreground hover:text-background rounded-full transition-all">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </motion.div>
    </motion.div>
  );
}
