"use client"

import * as React from "react"
import { useLaptopMgr } from "@/components/laptop-mgr-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatCurrency } from "@/lib/utils"
import { toast } from "sonner"
import { Wallet, ArrowDownCircle } from "lucide-react"

export default function PencairanPage() {
  const { balances, withdrawals, processWithdrawal, currentUser } = useLaptopMgr();
  const isAdmin = currentUser?.role === 'admin';

  const [selectedPos, setSelectedPos] = React.useState<keyof typeof balances>("danaRestock");
  const [amount, setAmount] = React.useState<number>(0);
  const [note, setNote] = React.useState("");
  const [kat, setKat] = React.useState("Kebutuhan Pribadi");
  const [tgl, setTgl] = React.useState(new Date().toISOString().split('T')[0]);

  if (!isAdmin) {
    return <div className="p-6">Akses ditolak.</div>;
  }

  const handleWithdraw = () => {
    if (amount <= 0 || amount > balances[selectedPos]) {
      toast.error("Jumlah tidak valid atau saldo tidak mencukupi.");
      return;
    }

    processWithdrawal({
      pos: selectedPos,
      amount,
      tgl,
      kat,
      note,
    });

    toast.success(`Berhasil mencairkan ${formatCurrency(amount)} dari ${selectedPos}`);
    setAmount(0);
    setNote("");
  };

  const posLabels: Record<string, string> = {
    danaRestock: "Dana Restock",
    tabunganKas: "Tabungan Kas",
    gaji: "Gaji / Prive",
    operasional: "Operasional COD"
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      <h1 className="text-2xl font-bold tracking-tight">Pencairan Dana</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Form Pencairan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Pos Keuangan</Label>
              <Select value={selectedPos} onValueChange={(val: any) => setSelectedPos(val)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="danaRestock">Dana Restock</SelectItem>
                  <SelectItem value="tabunganKas">Tabungan Kas</SelectItem>
                  <SelectItem value="gaji">Gaji / Prive</SelectItem>
                  <SelectItem value="operasional">Operasional COD</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="rounded-lg bg-muted/50 p-4 border flex flex-col gap-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Saldo Tersedia</span>
              <span className="text-2xl font-mono font-medium text-emerald-500">{formatCurrency(balances[selectedPos])}</span>
            </div>

            <div className="space-y-2">
              <Label>Jumlah Pencairan (Rp)</Label>
              <Input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Tanggal</Label>
                <Input type="date" value={tgl} onChange={(e) => setTgl(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Kategori</Label>
                <Select value={kat} onValueChange={setKat}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["Kebutuhan Pribadi", "Beli Stok", "Biaya Operasional", "Tabungan", "Lainnya"].map(k => (
                      <SelectItem key={k} value={k}>{k}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Keterangan</Label>
              <Input placeholder="Contoh: Gaji bulan Maret" value={note} onChange={(e) => setNote(e.target.value)} />
            </div>

            <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold" onClick={handleWithdraw}>
              <ArrowDownCircle className="mr-2 size-4" /> Cairkan Dana
            </Button>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Saldo Semua Pos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(balances).map(([key, val]) => (
                  <div key={key} className="p-3 rounded-lg border bg-card flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">{posLabels[key]}</span>
                    <span className="font-mono text-sm font-bold">{formatCurrency(val)}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Riwayat Pencairan</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>Pos</TableHead>
                    <TableHead>Kategori</TableHead>
                    <TableHead>Jumlah</TableHead>
                    <TableHead>Catatan</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {withdrawals.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="h-24 text-center text-muted-foreground italic">
                        Belum ada riwayat pencairan.
                      </TableCell>
                    </TableRow>
                  ) : (
                    [...withdrawals].reverse().map((w) => (
                      <TableRow key={w.id}>
                        <TableCell className="text-xs">{new Date(w.tgl).toLocaleDateString('id-ID')}</TableCell>
                        <TableCell className="text-xs">{posLabels[w.pos]}</TableCell>
                        <TableCell className="text-xs">{w.kat}</TableCell>
                        <TableCell className="text-xs font-mono text-red-500">-{formatCurrency(w.amount)}</TableCell>
                        <TableCell className="text-xs max-w-[150px] truncate">{w.note}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
