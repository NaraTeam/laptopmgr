"use client"

import * as React from "react"
import { useLaptopMgr } from "@/components/laptop-mgr-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { formatCurrency } from "@/lib/utils"
import { ALLOCATION_RULES } from "@/lib/constants"
import { toast } from "sonner"

export default function PenjualanPage() {
  const { laptops, units, processSale, currentUser } = useLaptopMgr();
  const isAdmin = currentUser?.role === 'admin';

  const [selectedLaptopId, setSelectedLaptopId] = React.useState<string>("");
  const [selectedUnitId, setSelectedUnitId] = React.useState<string>("");
  const [hargaJual, setHargaJual] = React.useState<number>(0);
  const [pembeli, setPembeli] = React.useState("");
  const [telp, setTelp] = React.useState("");
  const [metode, setMetode] = React.useState("Cash");
  const [garansi, setGaransi] = React.useState(14);
  const [tglJual, setTglJual] = React.useState(new Date().toISOString().split('T')[0]);

  const selectedLaptop = laptops.find(l => l.id === selectedLaptopId);
  const availableUnits = units.filter(u => u.laptopId === selectedLaptopId && u.status === 'tersedia');
  const selectedUnit = units.find(u => u.id === selectedUnitId);

  React.useEffect(() => {
    if (selectedLaptop) {
      setHargaJual(selectedLaptop.jualDefault);
    }
  }, [selectedLaptop]);

  // Allocation preview calculation
  const modalUnit = selectedUnit?.hargaModal || 0;
  const profit = hargaJual - modalUnit;
  const allocation = {
    restock: modalUnit + (profit * ALLOCATION_RULES.restockFromProfit),
    kas: profit * ALLOCATION_RULES.tabunganKasFromProfit,
    gaji: profit * ALLOCATION_RULES.gajiFromProfit,
    operasional: profit * ALLOCATION_RULES.operasionalFromProfit,
  };

  const handleProcessSale = () => {
    if (!selectedLaptopId || !selectedUnitId || !hargaJual) {
      toast.error("Mohon lengkapi data penjualan.");
      return;
    }

    processSale({
      laptopId: selectedLaptopId,
      unitId: selectedUnitId,
      hargaJual,
      tglJual,
      metode,
      pembeli,
      telp,
      garansi,
    });

    toast.success("Penjualan berhasil dicatat!");
    // Reset form
    setSelectedLaptopId("");
    setSelectedUnitId("");
    setHargaJual(0);
    setPembeli("");
    setTelp("");
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      <h1 className="text-2xl font-bold tracking-tight">Catat Penjualan</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Form Penjualan Baru</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                <Label>Pilih Unit / Serial Number</Label>
                <Select value={selectedUnitId} onValueChange={setSelectedUnitId} disabled={!selectedLaptopId}>
                  <SelectTrigger>
                    <SelectValue placeholder={selectedLaptopId ? "— Pilih unit —" : "— Pilih laptop dulu —"} />
                  </SelectTrigger>
                  <SelectContent>
                    {availableUnits.map(u => (
                      <SelectItem key={u.id} value={u.id}>{u.sn}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {selectedUnit && (
              <div className="rounded-lg bg-emerald-500/5 border border-emerald-500/10 p-3 flex justify-between items-center">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-500">SN Terpilih: {selectedUnit.sn}</div>
                {isAdmin && <div className="text-xs text-muted-foreground">Modal: {formatCurrency(selectedUnit.hargaModal)}</div>}
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Harga Jual (Rp)</Label>
                <Input type="number" value={hargaJual} onChange={(e) => setHargaJual(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Metode Bayar</Label>
                <Select value={metode} onValueChange={setMetode}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["Cash", "Transfer BCA", "Transfer BRI", "QRIS", "COD", "Shopee", "Tokopedia"].map(m => (
                      <SelectItem key={m} value={m}>{m}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Garansi (hari)</Label>
                <Input type="number" value={garansi} onChange={(e) => setGaransi(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Tanggal Jual</Label>
                <Input type="date" value={tglJual} onChange={(e) => setTglJual(e.target.value)} />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Nama Pembeli</Label>
              <Input placeholder="Opsional" value={pembeli} onChange={(e) => setPembeli(e.target.value)} />
            </div>

            {selectedUnit && (
              <div className="mt-6 space-y-3 rounded-xl border bg-muted/50 p-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Preview Alokasi Dana</p>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Harga Jual</span>
                    <span className="font-mono">{formatCurrency(hargaJual)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground text-emerald-500">Profit</span>
                    <span className="font-mono text-emerald-500">+{formatCurrency(profit)}</span>
                  </div>
                </div>
                <div className="h-px bg-border" />
                <div className="space-y-1">
                   <AllocationRow label="Modal kembali 100%" value={modalUnit} color="text-cyan-500" />
                   <AllocationRow label="+50% Profit → Restock" value={profit * 0.5} color="text-cyan-500" />
                   <AllocationRow label="Tabungan Kas 30%" value={allocation.kas} color="text-blue-500" />
                   <AllocationRow label="Gaji / Prive 15%" value={allocation.gaji} color="text-orange-500" />
                   <AllocationRow label="Operasional 5%" value={allocation.operasional} color="text-red-500" />
                </div>
                <div className="flex justify-between font-bold text-sm bg-emerald-500/10 p-2 rounded-lg text-emerald-600 mt-2">
                  <span>Dana Restock Total →</span>
                  <span>{formatCurrency(allocation.restock)}</span>
                </div>
              </div>
            )}

            <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white mt-4" onClick={handleProcessSale} disabled={!selectedUnitId}>
              ✓ Proses Penjualan
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Aturan Alokasi Dana</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <RuleBox title="Dana Restock" sub="100% Modal + 50% Profit" color="bg-cyan-500" />
            <RuleBox title="Tabungan Kas" sub="30% Profit" color="bg-blue-500" />
            <RuleBox title="Gaji / Prive" sub="15% Profit" color="bg-orange-500" />
            <RuleBox title="Operasional COD" sub="5% Profit" color="bg-red-500" />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function AllocationRow({ label, value, color }: { label: string, value: number, color: string }) {
  return (
    <div className="flex justify-between text-xs">
      <span className="text-muted-foreground">{label}</span>
      <span className={`font-mono ${color}`}>{formatCurrency(value)}</span>
    </div>
  )
}

function RuleBox({ title, sub, color }: { title: string, sub: string, color: string }) {
  return (
    <div className={`p-3 rounded-lg ${color}/10 border border-${color}/20 flex flex-col gap-1`}>
      <div className={`text-xs font-bold ${color.replace('bg-', 'text-')}`}>{title}</div>
      <div className="text-[10px] text-muted-foreground uppercase">{sub}</div>
    </div>
  )
}
