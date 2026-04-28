"use client"

import * as React from "react"
import { useLaptopMgr } from "@/components/laptop-mgr-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as ChartTooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import { formatCurrency } from "@/lib/utils"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function LaporanPage() {
  const { sales, currentUser } = useLaptopMgr();
  const isAdmin = currentUser?.role === 'admin';
  const [selectedYear, setSelectedYear] = React.useState(new Date().getFullYear().toString());

  if (!isAdmin) {
    return <div className="p-6">Akses ditolak. Halaman ini hanya untuk Administrator.</div>;
  }

  // Aggregate data by month
  const monthlyData = React.useMemo(() => {
    const data: Record<string, any> = {};
    const months = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
    
    months.forEach(m => {
      data[m] = { 
        month: m, 
        monthName: new Date(2000, parseInt(m)-1).toLocaleString('id-ID', { month: 'short' }),
        unit: 0, 
        omzet: 0, 
        profit: 0,
        restock: 0,
        kas: 0,
        gaji: 0,
        ops: 0
      };
    });

    sales.forEach(sale => {
      const date = new Date(sale.tglJual);
      if (date.getFullYear().toString() === selectedYear) {
        const m = (date.getMonth() + 1).toString().padStart(2, '0');
        if (data[m]) {
          data[m].unit += 1;
          data[m].omzet += sale.hargaJual;
          data[m].profit += sale.alokasi.profit;
          data[m].restock += sale.alokasi.restock;
          data[m].kas += sale.alokasi.kas;
          data[m].gaji += sale.alokasi.gaji;
          data[m].ops += sale.alokasi.operasional;
        }
      }
    });

    return Object.values(data);
  }, [sales, selectedYear]);

  const totalOmzet = monthlyData.reduce((acc, curr) => acc + curr.omzet, 0);
  const totalProfit = monthlyData.reduce((acc, curr) => acc + curr.profit, 0);
  const totalUnit = monthlyData.reduce((acc, curr) => acc + curr.unit, 0);

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Laporan Bulanan</h1>
          <p className="text-sm text-muted-foreground">Analisis performa bisnis Anda.</p>
        </div>
        <Select value={selectedYear} onValueChange={setSelectedYear}>
          <SelectTrigger className="w-[100px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {["2024", "2025", "2026"].map(y => (
              <SelectItem key={y} value={y}>{y}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Total Omzet Tahun {selectedYear}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-mono font-medium text-violet-500">{formatCurrency(totalOmzet)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Total Profit Tahun {selectedYear}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-mono font-medium text-emerald-500">{formatCurrency(totalProfit)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Total Unit Terjual</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-mono font-medium text-blue-500">{totalUnit} <span className="text-sm font-sans text-muted-foreground">unit</span></div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Grafik Omzet Bulanan</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="monthName" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `Rp${value/1000000}jt`} />
                <ChartTooltip 
                  contentStyle={{ backgroundColor: '#111', borderColor: '#333' }}
                  formatter={(value: any) => formatCurrency(Number(value))}
                />
                <Bar dataKey="omzet" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Grafik Profit Bulanan</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="monthName" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `Rp${value/1000000}jt`} />
                <ChartTooltip 
                  contentStyle={{ backgroundColor: '#111', borderColor: '#333' }}
                  formatter={(value: any) => formatCurrency(Number(value))}
                />
                <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Detail Keuangan Bulanan</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Bulan</TableHead>
                <TableHead>Unit</TableHead>
                <TableHead>Omzet</TableHead>
                <TableHead>Profit</TableHead>
                <TableHead>Restock</TableHead>
                <TableHead>Kas</TableHead>
                <TableHead>Gaji</TableHead>
                <TableHead>Margin</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {monthlyData.filter(d => d.unit > 0).map((data) => (
                <TableRow key={data.month}>
                  <TableCell className="font-medium">{new Date(2000, parseInt(data.month)-1).toLocaleString('id-ID', { month: 'long' })}</TableCell>
                  <TableCell>{data.unit}</TableCell>
                  <TableCell className="text-xs font-mono">{formatCurrency(data.omzet)}</TableCell>
                  <TableCell className="text-xs font-mono text-emerald-500">{formatCurrency(data.profit)}</TableCell>
                  <TableCell className="text-xs font-mono">{formatCurrency(data.restock)}</TableCell>
                  <TableCell className="text-xs font-mono">{formatCurrency(data.kas)}</TableCell>
                  <TableCell className="text-xs font-mono">{formatCurrency(data.gaji)}</TableCell>
                  <TableCell className="text-xs font-mono">
                    {data.omzet > 0 ? ((data.profit / data.omzet) * 100).toFixed(1) : 0}%
                  </TableCell>
                </TableRow>
              ))}
              {monthlyData.filter(d => d.unit > 0).length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="h-24 text-center text-muted-foreground italic">
                    Belum ada data penjualan untuk tahun ini.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
