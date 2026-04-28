"use client"

import * as React from "react"
import { useLaptopMgr } from "@/components/laptop-mgr-provider"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { 
  LayoutDashboardIcon, 
  PackageIcon, 
  ArrowUpRightIcon, 
  ArrowDownRightIcon, 
  TrendingUpIcon, 
  WalletCardsIcon, 
  HistoryIcon, 
  BarChart3Icon,
  Settings2Icon,
  CircleHelpIcon,
  SearchIcon,
  LaptopIcon
} from "lucide-react"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { currentUser } = useLaptopMgr();
  const isAdmin = currentUser?.role === 'admin';

  const data = {
    user: {
      name: currentUser?.name || "Guest",
      email: currentUser?.username || "guest",
      avatar: "",
    },
    navOverview: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboardIcon,
        isAdminOnly: true,
      },
    ],
    navOperasional: [
      {
        title: "Inventaris",
        url: "/inventaris",
        icon: PackageIcon,
      },
      {
        title: "Catat Penjualan",
        url: "/penjualan",
        icon: ArrowUpRightIcon,
      },
      {
        title: "Pembelian Stok",
        url: "/pembelian",
        icon: ArrowDownRightIcon,
        isAdminOnly: true,
      },
    ],
    navKeuangan: [
      {
        title: "Upgrade Modal",
        url: "/modal",
        icon: TrendingUpIcon,
        isAdminOnly: true,
      },
      {
        title: "Pencairan Dana",
        url: "/pencairan",
        icon: WalletCardsIcon,
        isAdminOnly: true,
      },
    ],
    navLaporan: [
      {
        title: "Riwayat Jual",
        url: "/riwayat",
        icon: HistoryIcon,
      },
      {
        title: "Laporan Bulanan",
        url: "/laporan",
        icon: BarChart3Icon,
        isAdminOnly: true,
      },
    ],
    navSecondary: [
      {
        title: "Settings",
        url: "/settings",
        icon: Settings2Icon,
      },
      {
        title: "Help",
        url: "#",
        icon: CircleHelpIcon,
      },
    ],
  };

  const filterNav = (items: any[]) => items.filter(item => !item.isAdminOnly || isAdmin);

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-emerald-500 text-black">
                  <LaptopIcon className="size-5" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-bold">Laptop<span className="text-emerald-500">Mgr</span></span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Enterprise v4</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <div className="px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Overview</div>
        <NavMain items={filterNav(data.navOverview)} />
        
        <div className="px-4 py-2 mt-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Operasional</div>
        <NavMain items={filterNav(data.navOperasional)} />
        
        {isAdmin && (
          <>
            <div className="px-4 py-2 mt-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Keuangan</div>
            <NavMain items={filterNav(data.navKeuangan)} />
          </>
        )}
        
        <div className="px-4 py-2 mt-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Laporan</div>
        <NavMain items={filterNav(data.navLaporan)} />

        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
