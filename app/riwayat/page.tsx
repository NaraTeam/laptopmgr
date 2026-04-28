"use client"

import * as React from "react"
import { useLaptopMgr } from "@/components/laptop-mgr-provider"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, FileDown } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export default function RiwayatPage() {
  const { sales, laptops, units, currentUser } = useLaptopMgr();
  const isAdmin = currentUser?.role === 'admin';
  const [searchTerm, setSearchTerm] = React.useState("");

  const filteredSales = sales.filter(s => {
    const laptop = laptops.find(l => l.id === s.laptopId);
    const unit = units.find(u => u.id === s.unitId);
    return (
      laptop?.merek.toLowerCase().includes(searchTerm.toLowerCase()) ||
      laptop?.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      unit?.sn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.pembeli.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }).sort((a, b) => new Date(b.tglJual).getTime() - new Date(a.tglJual).getTime());

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Riwayat Penjualan</h1>
          <p className="text-sm text-muted-foreground">Daftar semua transaksi yang telah berhasil diproses.</p>
        </div>
        {isAdmin && (
          <Button variant="outline" size="sm" className="gap-2">
            <FileDown className="size-4" /> Export CSV
          </Button>
        )}
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cari laptop, SN, atau pembeli..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tgl Jual</TableHead>
              <TableHead>Laptop</TableHead>
              <TableHead>SN</TableHead>
              <TableHead>Pembeli</TableHead>
              <TableHead>Bayar</TableHead>
              <TableHead>Harga Jual</TableHead>
              {isAdmin && <TableHead>Profit</TableHead>}
              <TableHead>Garansi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredSales.length === 0 ? (
              <TableRow>
                <TableCell colSpan={isAdmin ? 8 : 7} className="h-24 text-center text-muted-foreground italic">
                  Belum ada riwayat penjualan.
                </TableCell>
              </TableRow>
            ) : (
              filteredSales.map((sale) => {
                const laptop = laptops.find(l => l.id === sale.laptopId);
                const unit = units.find(u => u.id === sale.unitId);
                return (
                  <TableRow key={sale.id}>
                    <TableCell className="text-xs">
                      {new Date(sale.tglJual).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </TableCell>
                    <TableCell>
                      <div className="font-medium text-xs">{laptop?.merek}</div>
                      <div className="text-[10px] text-muted-foreground">{laptop?.model}</div>
                    </TableCell>
                    <TableCell className="font-mono text-[10px]">{unit?.sn}</TableCell>
                    <TableCell>
                      <div className="font-medium text-xs">{sale.pembeli || "-"}</div>
                      <div className="text-[10px] text-muted-foreground">{sale.telp}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[10px]">{sale.metode}</Badge>
                    </TableCell>
                    <TableCell className="text-xs font-mono">{formatCurrency(sale.hargaJual)}</TableCell>
                    {isAdmin && (
                      <TableCell className="text-xs font-mono text-emerald-500">
                        {formatCurrency(sale.alokasi.profit)}
                      </TableCell>
                    )}
                    <TableCell className="text-xs">{sale.garansi} hari</TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
