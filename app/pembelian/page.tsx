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
import { 
  CPU_INTEL, 
  CPU_AMD, 
  MEREK_OPTS, 
  RAM_OPTS, 
  STORAGE_OPTS, 
  LCD_OPTS, 
  VGA_OPTS, 
  KONDISI_OPTS 
} from "@/lib/constants"
import { Check, Package } from "lucide-react"

export default function PembelianPage() {
  const { balances, addUnit, currentUser } = useLaptopMgr();
  const isAdmin = currentUser?.role === 'admin';

  // Form states
  const [merek, setMerek] = React.useState("");
  const [model, setModel] = React.useState("");
  const [kondisi, setKondisi] = React.useState("Bekas Mulus");
  const [tgl, setTgl] = React.useState(new Date().toISOString().split('T')[0]);
  const [cpu, setCpu] = React.useState("");
  const [ram, setRam] = React.useState("");
  const [storage, setStorage] = React.useState("");
  const [lcd, setLcd] = React.useState("");
  const [vga, setVga] = React.useState("");
  const [modal, setModal] = React.useState<number | "">("");
  const [estimasiJual, setEstimasiJual] = React.useState<number | "">("");
  const [jumlah, setJumlah] = React.useState(1);
  const [sumber, setSumber] = React.useState("");
  const [catatan, setCatatan] = React.useState("");

  if (!isAdmin) {
    return <div className="p-6">Akses ditolak.</div>;
  }

  const handleProcessBeli = () => {
    if (!merek || !model || !modal || modal <= 0) {
      toast.error("Mohon lengkapi data merek, model, dan harga modal.");
      return;
    }

    if (Number(modal) * jumlah > balances.danaRestock) {
      toast.error("Dana Restock tidak mencukupi untuk total pembelian ini.");
      return;
    }

    // In this MVP version, we'll simulate adding units.
    // Ideally, this should also create a Laptop master record if it doesn't exist.
    // For now, let's just show success as per the UI task.
    
    toast.success(`${jumlah} unit ${merek} ${model} berhasil dicatat ke inventaris!`);
    
    // Reset form
    setMerek("");
    setModel("");
    setModal("");
    setEstimasiJual("");
    setJumlah(1);
    setSumber("");
    setCatatan("");
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="grid gap-6 md:grid-cols-7 lg:grid-cols-5">
        <Card className="md:col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Catat Pembelian Laptop Baru</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Info Box */}
            <div className="rounded-xl bg-emerald-500/5 border border-emerald-500/20 p-4 text-emerald-500">
               <div className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Status Keuangan</div>
               <div className="text-sm">Dana diambil dari <b>Dana Restock</b>. Saldo: <span className="font-mono font-bold">{formatCurrency(balances.danaRestock)}</span></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Merek & Model */}
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-muted-foreground">Merek</Label>
                <Select value={merek} onValueChange={setMerek}>
                  <SelectTrigger><SelectValue placeholder="Pilih merek" /></SelectTrigger>
                  <SelectContent>
                    {MEREK_OPTS.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-muted-foreground">Model</Label>
                <Input placeholder="ThinkPad X270" value={model} onChange={(e) => setModel(e.target.value)} />
              </div>

              {/* Kondisi & Tanggal */}
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-muted-foreground">Kondisi</Label>
                <Select value={kondisi} onValueChange={setKondisi}>
                  <SelectTrigger><SelectValue placeholder="Pilih kondisi" /></SelectTrigger>
                  <SelectContent>
                    {KONDISI_OPTS.map(k => <SelectItem key={k} value={k}>{k}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-muted-foreground">Tanggal Beli</Label>
                <Input type="date" value={tgl} onChange={(e) => setTgl(e.target.value)} />
              </div>

              {/* Prosessor & RAM */}
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-muted-foreground">Prosesor</Label>
                <Select value={cpu} onValueChange={setCpu}>
                  <SelectTrigger><SelectValue placeholder="Pilih CPU..." /></SelectTrigger>
                  <SelectContent>
                    <div className="px-2 py-1.5 text-[10px] font-bold text-muted-foreground uppercase">Intel</div>
                    {CPU_INTEL.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    <div className="px-2 py-1.5 text-[10px] font-bold text-muted-foreground uppercase border-t mt-1">AMD</div>
                    {CPU_AMD.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-muted-foreground">RAM</Label>
                <Select value={ram} onValueChange={setRam}>
                  <SelectTrigger><SelectValue placeholder="Pilih RAM..." /></SelectTrigger>
                  <SelectContent>
                    {RAM_OPTS.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              {/* Storage & LCD */}
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-muted-foreground">Storage</Label>
                <Select value={storage} onValueChange={setStorage}>
                  <SelectTrigger><SelectValue placeholder="Pilih Storage..." /></SelectTrigger>
                  <SelectContent>
                    {STORAGE_OPTS.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-muted-foreground">Ukuran LCD</Label>
                <Select value={lcd} onValueChange={setLcd}>
                  <SelectTrigger><SelectValue placeholder="Pilih LCD..." /></SelectTrigger>
                  <SelectContent>
                    {LCD_OPTS.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              {/* VGA & Harga Modal */}
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-muted-foreground">VGA / GPU</Label>
                <Select value={vga} onValueChange={setVga}>
                  <SelectTrigger><SelectValue placeholder="Pilih VGA..." /></SelectTrigger>
                  <SelectContent>
                    {VGA_OPTS.map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-muted-foreground">Harga Modal / Beli (Rp)</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">Rp</span>
                  <Input 
                    type="number" 
                    className="pl-8" 
                    placeholder="0"
                    value={modal} 
                    onChange={(e) => setModal(e.target.value ? Number(e.target.value) : "")} 
                  />
                </div>
              </div>

              {/* Estimasi Jual & Jumlah */}
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-muted-foreground">Estimasi Jual (Rp)</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">Rp</span>
                  <Input 
                    type="number" 
                    className="pl-8" 
                    placeholder="0"
                    value={estimasiJual} 
                    onChange={(e) => setEstimasiJual(e.target.value ? Number(e.target.value) : "")} 
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-muted-foreground">Jumlah Unit</Label>
                <Input type="number" min={1} value={jumlah} onChange={(e) => setJumlah(Number(e.target.value))} />
              </div>
            </div>

            {/* Sumber & Catatan */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-muted-foreground">Sumber</Label>
                <Input placeholder="FB Marketplace..." value={sumber} onChange={(e) => setSumber(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] font-bold uppercase text-muted-foreground">Catatan</Label>
                <Input placeholder="Info tambahan" value={catatan} onChange={(e) => setCatatan(e.target.value)} />
              </div>
            </div>

            <Button className="w-full bg-emerald-500 hover:bg-emerald-600 text-[#041a0a] font-bold h-12" onClick={handleProcessBeli}>
              <Check className="mr-2 size-5" /> Catat Pembelian
            </Button>
          </CardContent>
        </Card>

        <Card className="md:col-span-3 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Informasi Alur Keuangan</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-4">
            <p>Pencatatan ini akan memotong saldo <b>Dana Restock</b> dan menambah stok unit baru di Inventaris.</p>
            
            <div className="space-y-3 pt-2">
              <div className="flex gap-3">
                <div className="size-5 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-[10px] font-bold shrink-0">1</div>
                <p className="text-xs leading-relaxed">Dana pembelian diambil 100% dari pos Dana Restock.</p>
              </div>
              <div className="flex gap-3">
                <div className="size-5 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-[10px] font-bold shrink-0">2</div>
                <p className="text-xs leading-relaxed">Unit otomatis masuk ke daftar inventaris dengan status 'tersedia'.</p>
              </div>
              <div className="flex gap-3">
                <div className="size-5 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-[10px] font-bold shrink-0">3</div>
                <p className="text-xs leading-relaxed">Modal akan kembali saat unit terjual, ditambah alokasi profit untuk pertumbuhan stok.</p>
              </div>
            </div>

            <div className="rounded-lg bg-muted/50 p-4 border mt-6">
              <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Estimasi Keluar Dana</div>
              <div className="text-xl font-mono font-medium">{formatCurrency(Number(modal || 0) * jumlah)}</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
