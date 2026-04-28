"use client"

import * as React from "react"
import { useLaptopMgr } from "@/components/laptop-mgr-provider"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, MoreHorizontal } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { CPU_INTEL, CPU_AMD } from "@/lib/constants"

export default function InventarisPage() {
  const { laptops, units, addLaptop, addUnit, currentUser } = useLaptopMgr();
  const isAdmin = currentUser?.role === 'admin';
  const [searchTerm, setSearchTerm] = React.useState("");

  const filteredLaptops = laptops.filter(l => 
    l.merek.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Inventaris</h1>
          <p className="text-sm text-muted-foreground">Kelola stok laptop dan unit Anda.</p>
        </div>
        {isAdmin && <AddLaptopDialog onAdd={addLaptop} />}
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cari merek/model..."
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
              <TableHead className="w-[50px]">#</TableHead>
              <TableHead>Laptop</TableHead>
              <TableHead>Spesifikasi</TableHead>
              <TableHead>Kondisi</TableHead>
              {isAdmin && <TableHead>Modal</TableHead>}
              <TableHead>Harga Jual</TableHead>
              <TableHead>Stok</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLaptops.length === 0 ? (
              <TableRow>
                <TableCell colSpan={isAdmin ? 8 : 7} className="h-24 text-center text-muted-foreground italic">
                  Belum ada data laptop.
                </TableCell>
              </TableRow>
            ) : (
              filteredLaptops.map((laptop, index) => {
                const laptopUnits = units.filter(u => u.laptopId === laptop.id && u.status === 'tersedia');
                return (
                  <TableRow key={laptop.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>
                      <div className="font-medium">{laptop.merek}</div>
                      <div className="text-xs text-muted-foreground">{laptop.model}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-xs truncate max-w-[200px]">
                        {laptop.cpu} · {laptop.ram} · {laptop.storage}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{laptop.kondisi}</Badge>
                    </TableCell>
                    {isAdmin && <TableCell>{formatCurrency(laptop.modalDefault)}</TableCell>}
                    <TableCell>{formatCurrency(laptop.jualDefault)}</TableCell>
                    <TableCell>
                      <Badge variant={laptopUnits.length > 0 ? "secondary" : "destructive"}>
                        {laptopUnits.length} Unit
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                       <AddUnitDialog laptop={laptop} onAdd={addUnit} isAdmin={isAdmin} />
                    </TableCell>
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

function AddLaptopDialog({ onAdd }: { onAdd: (l: any) => void }) {
  const [open, setOpen] = React.useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    onAdd({
      merek: formData.get("merek"),
      model: formData.get("model"),
      cpu: formData.get("cpu"),
      ram: formData.get("ram"),
      storage: formData.get("storage"),
      lcd: formData.get("lcd"),
      vga: formData.get("vga"),
      kondisi: formData.get("kondisi"),
      modalDefault: Number(formData.get("modal")),
      jualDefault: Number(formData.get("jual")),
      sumber: formData.get("sumber"),
      catatan: formData.get("catatan"),
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white">
          <Plus className="mr-2 h-4 w-4" /> Tambah Laptop
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Tambah Laptop Baru</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="merek">Merek</Label>
                <Input id="merek" name="merek" placeholder="Lenovo" required />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="model">Model</Label>
                <Input id="model" name="model" placeholder="ThinkPad X270" required />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="cpu">CPU</Label>
              <Select name="cpu" required>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih CPU" />
                </SelectTrigger>
                <SelectContent>
                  {[...CPU_INTEL, ...CPU_AMD].map(cpu => (
                    <SelectItem key={cpu} value={cpu}>{cpu}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="modal">Harga Modal (Rp)</Label>
                <Input id="modal" name="modal" type="number" required />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="jual">Harga Jual (Rp)</Label>
                <Input id="jual" name="jual" type="number" required />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Simpan</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function AddUnitDialog({ laptop, onAdd, isAdmin }: { laptop: any, onAdd: (u: any) => void, isAdmin: boolean }) {
  const [open, setOpen] = React.useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    onAdd({
      laptopId: laptop.id,
      sn: formData.get("sn"),
      tglBeli: formData.get("tglBeli"),
      hargaModal: Number(formData.get("modal")),
      catatan: formData.get("catatan"),
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Kelola Unit: {laptop.merek} {laptop.model}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="sn">Serial Number (SN)</Label>
              <Input id="sn" name="sn" placeholder="ABC123XYZ" required className="uppercase" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="tglBeli">Tanggal Beli</Label>
              <Input id="tglBeli" name="tglBeli" type="date" required defaultValue={new Date().toISOString().split('T')[0]} />
            </div>
            {isAdmin && (
              <div className="flex flex-col gap-2">
                <Label htmlFor="modal">Harga Modal Unit (Rp)</Label>
                <Input id="modal" name="modal" type="number" required defaultValue={laptop.modalDefault} />
              </div>
            )}
            <div className="flex flex-col gap-2">
              <Label htmlFor="catatan">Catatan</Label>
              <Input id="catatan" name="catatan" placeholder="Kondisi mulus..." />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">Tambah Unit</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
