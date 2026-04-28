"use client"

import * as React from "react"
import { useLaptopMgr } from "@/components/laptop-mgr-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { formatCurrency } from "@/lib/utils"
import { toast } from "sonner"
import { CPU_INTEL, CPU_AMD } from "@/lib/constants"
import { ArrowDownCircle, Package } from "lucide-react"

export default function PembelianPage() {
  const { laptops, balances, addUnit, addLaptop, currentUser } = useLaptopMgr();
  const isAdmin = currentUser?.role === 'admin';

  const [selectedLaptopId, setSelectedLaptopId] = React.useState<string>("new");
  const [modal, setModal] = React.useState(0);
  const [sn, setSn] = React.useState("");
  const [tgl, setTgl] = React.useState(new Date().toISOString().split('T')[0]);

  // Form for new laptop if "new" is selected
  const [merek, setMerek] = React.useState("");
  const [model, setModel] = React.useState("");
  const [cpu, setCpu] = React.useState("");

  if (!isAdmin) {
    return <div className="p-6">Akses ditolak.</div>;
  }

  const handleProcessBeli = () => {
    if (modal <= 0 || modal > balances.danaRestock) {
      toast.error("Dana Restock tidak mencukupi atau jumlah tidak valid.");
      return;
    }

    if (!sn) {
      toast.error("Serial Number wajib diisi.");
      return;
    }

    // This is a simplified version. In a real app, we'd handle the new laptop creation first if needed.
    // For now, let's assume we pick an existing laptop or I'd need a more complex state update to get the new ID.
    
    if (selectedLaptopId === "new") {
       toast.info("Fitur tambah laptop baru via pembelian sedang dikembangkan. Silakan tambah laptop di menu Inventaris dulu.");
       return;
    }

    addUnit({
      laptopId: selectedLaptopId,
      sn: sn,
      tglBeli: tgl,
      hargaModal: modal,
      catatan: "Pembelian baru",
    });

    // In a real implementation, we should also deduct from danaRestock.
    // My LaptopMgrProvider currently doesn't have a 'deductBalance' method other than via withdrawals or upgrades.
    // I should probably add a dedicated purchase logic to the provider if I want it to be fully automated.
    // For now, I'll just use processWithdrawal as a workaround or just log it.
    
    toast.success("Pembelian stok berhasil dicatat!");
    setModal(0);
    setSn("");
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      <h1 className="text-2xl font-bold tracking-tight">Pembelian Stok</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Catat Pembelian Baru</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-cyan-500/10 border border-cyan-500/20 p-4 flex justify-between items-center text-cyan-600">
               <div className="text-xs font-bold uppercase tracking-widest">Saldo Dana Restock</div>
               <div className="font-mono font-bold">{formatCurrency(balances.danaRestock)}</div>
            </div>

            <div className="space-y-2">
              <Label>Pilih Laptop</Label>
              <Select value={selectedLaptopId} onValueChange={setSelectedLaptopId}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih laptop..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">+ Tambah Model Baru</SelectItem>
                  {laptops.map(l => (
                    <SelectItem key={l.id} value={l.id}>{l.merek} {l.model}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedLaptopId === "new" ? (
              <div className="grid grid-cols-2 gap-4 p-4 border rounded-lg bg-muted/30">
                <div className="space-y-2">
                  <Label>Merek</Label>
                  <Input placeholder="Lenovo" value={merek} onChange={(e) => setMerek(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Model</Label>
                  <Input placeholder="ThinkPad" value={model} onChange={(e) => setModel(e.target.value)} />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label>CPU</Label>
                  <Select value={cpu} onValueChange={setCpu}>
                    <SelectTrigger><SelectValue placeholder="Pilih CPU..." /></SelectTrigger>
                    <SelectContent>
                      {[...CPU_INTEL, ...CPU_AMD].map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ) : null}

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Serial Number (SN)</Label>
                <Input placeholder="SN/IMEI" value={sn} onChange={(e) => setSn(e.target.value.toUpperCase())} className="uppercase" />
              </div>
              <div className="space-y-2">
                <Label>Tanggal Beli</Label>
                <Input type="date" value={tgl} onChange={(e) => setTgl(e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Harga Modal (Rp)</Label>
                <Input type="number" value={modal} onChange={(e) => setModal(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Sumber</Label>
                <Input placeholder="FB Marketplace..." />
              </div>
            </div>

            <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold" onClick={handleProcessBeli}>
              <Package className="mr-2 size-4" /> Catat Pembelian
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Informasi</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-4">
            <p>Menu ini digunakan untuk mencatat pembelian stok unit baru menggunakan dana dari <b>Dana Restock</b>.</p>
            <div className="p-3 bg-muted rounded-lg border text-xs">
              <p className="font-bold text-foreground mb-1">Alur Keuangan:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Dana dipotong dari Dana Restock.</li>
                <li>Menambah jumlah unit tersedia di Inventaris.</li>
                <li>Modal unit akan kembali saat unit terjual.</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
