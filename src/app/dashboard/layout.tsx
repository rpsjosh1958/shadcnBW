'use client';

import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarGroup, SidebarGroupLabel, SidebarGroupContent } from "@/components/ui/sidebar";
import { LayoutDashboard, Users, Settings, LogOut, PieChart, Bell, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { logout } from "@/lib/features/auth/authSlice";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import DashboardGuard from "@/components/providers/dashboard-guard";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    router.push('/login');
  };

  const navItems = [
    { title: "Dashboard", icon: LayoutDashboard, url: "/dashboard" },
    { title: "Analytics", icon: PieChart, url: "/dashboard/analytics" },
    { title: "Users", icon: Users, url: "/dashboard/users" },
  ];

  return (
    <DashboardGuard>
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-background overflow-hidden">
          <Sidebar className="border-r-2 border-foreground/10">
            <SidebarHeader className="p-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-foreground rounded-sm flex items-center justify-center">
                  <span className="text-background font-black text-xl">B</span>
                </div>
                <span className="text-xl font-black tracking-tighter">BW.CORE</span>
              </div>
            </SidebarHeader>
            <SidebarContent className="px-4">
              <SidebarGroup>
                <SidebarGroupLabel className="text-xs font-bold tracking-widest text-foreground/40 px-2 mb-2">GENERAL</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {navItems.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton 
                          render={
                            <Link href={item.url} className="flex items-center gap-3 py-6 px-4 hover:bg-foreground/5 transition-colors group">
                              <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                              <span className="font-bold tracking-tight">{item.title}</span>
                            </Link>
                          }
                        />
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
              <Separator className="my-4 bg-foreground/10" />
              <SidebarGroup>
                <SidebarGroupLabel className="text-xs font-bold tracking-widest text-foreground/40 px-2 mb-2">SYSTEM</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton 
                        render={
                          <Link href="/dashboard/settings" className="flex items-center gap-3 py-6 px-4 hover:bg-foreground/5 transition-colors group">
                            <Settings className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                            <span className="font-bold tracking-tight">Settings</span>
                          </Link>
                        }
                      />
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="p-6">
              <button 
                onClick={handleLogout}
                className="flex items-center gap-3 w-full py-3 px-4 rounded-sm border-2 border-foreground/20 hover:bg-foreground hover:text-background transition-all group"
              >
                <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span className="font-bold tracking-widest text-xs">LOGOUT</span>
              </button>
            </SidebarFooter>
          </Sidebar>
          
          <main className="flex-1 flex flex-col min-w-0">
            <header className="h-20 border-b-2 border-foreground/10 flex items-center justify-between px-8 bg-background/50 backdrop-blur-md sticky top-0 z-10">
              <div className="flex items-center gap-4 w-1/3">
                <div className="relative w-full max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
                  <Input 
                    placeholder="Search assets..." 
                    className="pl-10 border-2 border-foreground/10 focus:border-foreground transition-all rounded-sm"
                  />
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <Button variant="ghost" size="icon" className="relative hover:bg-foreground/5">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-foreground rounded-full border-2 border-background" />
                </Button>
                <div className="flex items-center gap-3 pl-6 border-l-2 border-foreground/10">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-black tracking-tight uppercase leading-none">{user?.name || 'GUEST'}</p>
                    <p className="text-[10px] font-bold text-foreground/40 tracking-widest uppercase mt-1">Administrator</p>
                  </div>
                  <Avatar className="w-10 h-10 border-2 border-foreground/10">
                    <AvatarFallback className="bg-foreground text-background font-black uppercase">
                      {user?.name?.[0] || 'G'}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </div>
            </header>
            
            <div className="flex-1 overflow-auto p-8 custom-scrollbar">
              {children}
            </div>
          </main>
        </div>
      </SidebarProvider>
    </DashboardGuard>
  );
}
