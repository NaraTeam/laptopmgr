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
import { UPGRADE_TYPES } from "@/lib/constants"
import { Separator } from "@/components/ui/separator"
import { TrendingUp, Plus, Trash2 } from "lucide-react"

export default function ModalPage() {
  const { laptops, units, balances, addUpgrade, currentUser } = useLaptopMgr();
  const isAdmin = currentUser?.role === 'admin';

  const [selectedLaptopId, setSelectedLaptopId] = React.useState("");
  const [selectedUnitId, setSelectedUnitId] = React.useState("");
  const [tgl, setTgl] = React.useState(new Date().toISOString().split('T')[0]);
  const [items, setItems] = React.useState<{ id: string, jenis: string, biaya: number }[]>([
    { id: "1", jenis: "", biaya: 0 }
  ]);

  const selectedUnit = units.find(u => u.id === selectedUnitId);
  const laptopOfUnit = laptops.find(l => l.id === selectedLaptopId);
  const totalBiaya = items.reduce((acc, curr) => acc + curr.biaya, 0);

  if (!isAdmin) {
    return <div className="p-6">Akses ditolak.</div>;
  }

  const handleAddRow = () => {
    setItems([...items, { id: crypto.randomUUID(), jenis: "", biaya: 0 }]);
  };

  const handleRemoveRow = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter(i => i.id !== id));
    }
  };

  const handleUpdateRow = (id: string, field: 'jenis' | 'biaya', value: any) => {
    setItems(items.map(i => i.id === id ? { ...i, [field]: value } : i));
  };

  const handleProcessUpgrade = () => {
    if (!selectedUnitId || totalBiaya <= 0) {
      toast.error("Mohon pilih unit dan isi biaya upgrade.");
      return;
    }

    if (totalBiaya > balances.danaRestock) {
      toast.error("Dana Restock tidak mencukupi.");
      return;
    }

    items.forEach(item => {
      if (item.jenis && item.biaya > 0) {
        addUpgrade(selectedUnitId, {
          tgl,
          jenis: item.jenis,
          biaya: item.biaya
        });
      }
    });

    toast.success("Upgrade berhasil dicatat!");
    setItems([{ id: "1", jenis: "", biaya: 0 }]);
    setSelectedUnitId("");
  };

  const allUpgrades = units.flatMap(u => 
    u.upgrades.map(upg => ({ ...upg, unitSn: u.sn, laptopName: laptops.find(l => l.id === u.laptopId)?.merek + " " + laptops.find(l => l.id === u.laptopId)?.model }))
  ).sort((a, b) => new Date(b.tgl).getTime() - new Date(a.tgl).getTime());

  return (
    <div className="flex flex-col gap-6 p-6">
      <h1 className="text-2xl font-bold tracking-tight">Upgrade Modal</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Catat Upgrade / Perbaikan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Pilih Laptop</Label>
                <Select value={selectedLaptopId} onValueChange={(val) => { setSelectedLaptopId(val); setSelectedUnitId(""); }}>
                  <SelectTrigger>
                    <SelectValue placeholder="— Pilih laptop —" />
                  </SelectTrigger>
                  <SelectContent>
                    {laptops.map(l => (
                      <SelectItem key={l.id} value={l.id}>{l.merek} {l.model}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Pilih Unit (SN)</Label>
                <Select value={selectedUnitId} onValueChange={setSelectedUnitId} disabled={!selectedLaptopId}>
                  <SelectTrigger>
                    <SelectValue placeholder={selectedLaptopId ? "— Pilih SN —" : "— Pilih laptop dulu —"} />
                  </SelectTrigger>
                  <SelectContent>
                    {units.filter(u => u.laptopId === selectedLaptopId && u.status === 'tersedia').map(u => (
                      <SelectItem key={u.id} value={u.id}>{u.sn}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {selectedUnit && (
              <div className="rounded-lg bg-muted/50 p-3 border space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">SN</span>
                  <span className="font-mono text-cyan-500 font-bold">{selectedUnit.sn}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Modal Saat Ini</span>
                  <span className="font-mono text-orange-500 font-bold">{formatCurrency(selectedUnit.hargaModal)}</span>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label>Tanggal</Label>
              <Input type="date" value={tgl} onChange={(e) => setTgl(e.target.value)} />
            </div>

            <Separator />
            
            <div className="space-y-3">
              <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Item Upgrade</Label>
              {items.map((item, idx) => (
                <div key={item.id} className="grid grid-cols-12 gap-2 items-end">
                  <div className="col-span-6 space-y-1">
                    <Select value={item.jenis} onValueChange={(val) => handleUpdateRow(item.id, 'jenis', val)}>
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue placeholder="Pilih jenis..." />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(UPGRADE_TYPES).map(([cat, opts]) => (
                          <React.Fragment key={cat}>
                            <div className="px-2 py-1.5 text-[10px] font-bold text-muted-foreground uppercase">{cat}</div>
                            {opts.map(o => <SelectItem key={o} value={o} className="text-xs">{o}</SelectItem>)}
                          </React.Fragment>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-4 space-y-1">
                    <Input 
                      type="number" 
                      className="h-8 text-xs" 
                      placeholder="Biaya"
                      value={item.biaya}
                      onChange={(e) => handleUpdateRow(item.id, 'biaya', Number(e.target.value))}
                    />
                  </div>
                  <div className="col-span-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleRemoveRow(item.id)}>
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </div>
              ))}
              <Button variant="ghost" size="sm" className="w-full h-8 border-dashed text-[10px] uppercase font-bold" onClick={handleAddRow}>
                <Plus className="mr-1 size-3" /> Tambah Item
              </Button>
            </div>

            {selectedUnit && (
              <div className="rounded-lg bg-card border p-3 space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Modal Awal</span>
                  <span className="font-mono">{formatCurrency(selectedUnit.hargaModal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">+ Total Biaya</span>
                  <span className="font-mono text-orange-500">+{formatCurrency(totalBiaya)}</span>
                </div>
                <Separator className="my-1" />
                <div className="flex justify-between font-bold">
                  <span>= Modal Baru</span>
                  <span className="font-mono text-emerald-500">{formatCurrency(selectedUnit.hargaModal + totalBiaya)}</span>
                </div>
              </div>
            )}

            <Button className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold" onClick={handleProcessUpgrade} disabled={!selectedUnitId || totalBiaya === 0}>
              <TrendingUp className="mr-2 size-4" /> Catat Upgrade
            </Button>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Log Upgrade Terbaru</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tgl</TableHead>
                    <TableHead>Laptop</TableHead>
                    <TableHead>SN</TableHead>
                    <TableHead>Jenis</TableHead>
                    <TableHead>Biaya</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allUpgrades.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="h-24 text-center text-muted-foreground italic">
                        Belum ada riwayat upgrade.
                      </TableCell>
                    </TableRow>
                  ) : (
                    allUpgrades.map((upg) => (
                      <TableRow key={upg.id}>
                        <TableCell className="text-[10px]">{new Date(upg.tgl).toLocaleDateString('id-ID')}</TableCell>
                        <TableCell className="text-[10px] font-medium">{upg.laptopName}</TableCell>
                        <TableCell className="text-[10px] font-mono">{upg.unitSn}</TableCell>
                        <TableCell className="text-[10px]">{upg.jenis}</TableCell>
                        <TableCell className="text-[10px] font-mono text-orange-500">+{formatCurrency(upg.biaya)}</TableCell>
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
