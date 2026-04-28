"use client"

import { useLaptopMgr } from "@/components/laptop-mgr-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  TrendingUp, 
  Package, 
  ArrowUpRight, 
  Wallet, 
  Users, 
  CreditCard,
  AlertTriangle
} from "lucide-react"
import { formatCurrency } from "@/lib/utils" // I'll create this helper

export default function DashboardPage() {
  const { balances, sales, units, currentUser } = useLaptopMgr();
  const isAdmin = currentUser?.role === 'admin';

  // Derived metrics
  const totalTrx = sales.length;
  const totalActiveCapital = balances.danaRestock + balances.tabunganKas + balances.gaji + balances.operasional;
  
  // Recent sales (last 5)
  const recentSales = [...sales].sort((a, b) => new Date(b.tglJual).getTime() - new Date(a.tglJual).getTime()).slice(0, 5);

  // Low stock alert (units < 2 for each laptop type)
  // This is a simplified check
  const lowStockCount = 0; // Placeholder for now

  if (!isAdmin) {
    return (
      <div className="flex flex-col gap-6 p-6">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Selamat datang, {currentUser?.name}. Gunakan sidebar untuk mengakses menu operasional.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
            ● Online Mode
          </Badge>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-xl border bg-card p-6 shadow-sm">
        <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-500" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-500 mb-1">Total Modal Aktif</p>
            <h2 className="text-4xl font-mono font-medium tracking-tighter">{formatCurrency(totalActiveCapital)}</h2>
            <div className="flex gap-2 mt-3">
              <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500 border-transparent">
                Restock: {formatCurrency(balances.danaRestock)}
              </Badge>
              <Badge variant="secondary" className="bg-violet-500/10 text-violet-500 border-transparent">
                Profit: {formatCurrency(balances.tabunganKas + balances.gaji + balances.operasional)}
              </Badge>
            </div>
          </div>
          <div className="md:text-right">
            <p className="text-xs text-muted-foreground mb-1">Total Transaksi</p>
            <div className="flex items-baseline md:justify-end gap-1">
              <span className="text-3xl font-mono font-medium">{totalTrx}</span>
              <span className="text-sm text-muted-foreground">unit terjual</span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="rounded-lg border bg-muted/50 p-3">
            <p className="text-[10px] font-bold uppercase text-cyan-500 mb-1">Modal Kembali</p>
            <p className="text-sm font-mono font-medium text-cyan-500">
               {formatCurrency(sales.reduce((acc, s) => acc + s.alokasi.modalUnit, 0))}
            </p>
          </div>
          <div className="rounded-lg border bg-muted/50 p-3">
            <p className="text-[10px] font-bold uppercase text-violet-500 mb-1">+50% → Restock</p>
            <p className="text-sm font-mono font-medium text-violet-500">
              {formatCurrency(sales.reduce((acc, s) => acc + (s.alokasi.profit * 0.5), 0))}
            </p>
          </div>
          <div className="rounded-lg border bg-emerald-500/5 border-emerald-500/10 p-3">
            <p className="text-[10px] font-bold uppercase text-emerald-500 mb-1">Dana Restock</p>
            <p className="text-sm font-mono font-medium text-emerald-500">{formatCurrency(balances.danaRestock)}</p>
          </div>
          <div className="rounded-lg border bg-violet-500/5 border-violet-500/10 p-3">
            <p className="text-[10px] font-bold uppercase text-violet-500 mb-1">Total Profit</p>
            <p className="text-sm font-mono font-medium text-violet-500">
              {formatCurrency(sales.reduce((acc, s) => acc + s.alokasi.profit, 0))}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard 
          title="Tabungan Kas" 
          value={balances.tabunganKas} 
          sub="30% profit" 
          color="blue" 
          icon={<Wallet className="size-4" />} 
        />
        <MetricCard 
          title="Gaji / Prive" 
          value={balances.gaji} 
          sub="15% profit" 
          color="orange" 
          icon={<Users className="size-4" />} 
        />
        <MetricCard 
          title="Operasional" 
          value={balances.operasional} 
          sub="5% profit" 
          color="red" 
          icon={<CreditCard className="size-4" />} 
        />
        <MetricCard 
          title="Total Aset" 
          value={totalActiveCapital} 
          sub="Semua pos" 
          color="gray" 
          icon={<TrendingUp className="size-4" />} 
        />
      </div>

      <div className="grid gap-4 md:grid-cols-7">
        <Card className="md:col-span-4">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Distribusi Dana</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <DistributionBar label="Dana Restock" value={balances.danaRestock} max={totalActiveCapital} color="bg-emerald-500" />
              <DistributionBar label="Tabungan Kas" value={balances.tabunganKas} max={totalActiveCapital} color="bg-blue-500" />
              <DistributionBar label="Gaji / Prive" value={balances.gaji} max={totalActiveCapital} color="bg-orange-500" />
              <DistributionBar label="Operasional" value={balances.operasional} max={totalActiveCapital} color="bg-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-3">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">Penjualan Terbaru</CardTitle>
            <Badge variant="ghost" className="text-xs font-normal">Semua →</Badge>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentSales.length === 0 ? (
                <div className="flex h-32 items-center justify-center text-xs text-muted-foreground italic">
                  Belum ada transaksi
                </div>
              ) : (
                recentSales.map((sale) => (
                  <div key={sale.id} className="flex items-center justify-between text-sm">
                    <div className="flex flex-col">
                      <span className="font-medium">Unit #{sale.unitId.slice(0, 8)}</span>
                      <span className="text-xs text-muted-foreground">{new Date(sale.tglBeli).toLocaleDateString('id-ID')}</span>
                    </div>
                    <span className="font-mono text-emerald-500">{formatCurrency(sale.hargaJual)}</span>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {lowStockCount > 0 && (
        <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-4 text-amber-600 flex items-center gap-3">
          <AlertTriangle className="size-5" />
          <div className="text-sm font-medium">Perhatian: {lowStockCount} unit laptop memiliki stok yang menipis.</div>
        </div>
      )}
    </div>
  )
}

function MetricCard({ title, value, sub, color, icon }: { title: string, value: number, sub: string, color: string, icon: React.ReactNode }) {
  const colorMap: Record<string, string> = {
    blue: "bg-blue-500",
    orange: "bg-orange-500",
    red: "bg-red-500",
    gray: "bg-muted-foreground/50",
    emerald: "bg-emerald-500"
  }

  return (
    <Card className="relative overflow-hidden">
      <div className={`absolute top-0 left-0 h-1 w-full ${colorMap[color]}`} />
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          {title}
        </CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-mono font-medium tracking-tight">{formatCurrency(value)}</div>
        <p className="text-xs text-muted-foreground mt-1">{sub}</p>
      </CardContent>
    </Card>
  )
}

function DistributionBar({ label, value, max, color }: { label: string, value: number, max: number, color: string }) {
  const percentage = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono font-medium">{formatCurrency(value)}</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
        <div 
          className={`h-full rounded-full ${color} transition-all duration-1000 ease-in-out`} 
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
