"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Pencil, Plus, Save, Trash2 } from "lucide-react";
import { useState } from "react";

interface Listing {
  id: string;
  name: string;
  stock: number;
  price: string;
  status: "ACTIVE" | "OUT OF STOCK";
}

const INITIAL_LISTINGS: Listing[] = [
  {
    id: "1",
    name: "Wireless Headphones Pro",
    stock: 45,
    price: "€249.99",
    status: "ACTIVE",
  },
  {
    id: "2",
    name: "Smart Watch Series 5",
    stock: 23,
    price: "€399.99",
    status: "ACTIVE",
  },
  {
    id: "3",
    name: "Laptop Stand Aluminum",
    stock: 0,
    price: "€79.99",
    status: "OUT OF STOCK",
  },
  {
    id: "4",
    name: "USB-C Hub 7-in-1",
    stock: 67,
    price: "€49.99",
    status: "ACTIVE",
  },
];

export default function MarketplaceListingsPage() {
  const [products, setProducts] = useState<Listing[]>(INITIAL_LISTINGS);
  const [isOpen, setIsOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Listing | null>(null);

  // Form States
  const [formName, setFormName] = useState("");
  const [formStock, setFormStock] = useState<number>(0);
  const [formPrice, setFormPrice] = useState("");
  const [formStatus, setFormStatus] = useState<"ACTIVE" | "OUT OF STOCK">("ACTIVE");

  const openAddModal = () => {
    setEditingProduct(null);
    setFormName("");
    setFormStock(0);
    setFormPrice("");
    setFormStatus("ACTIVE");
    setIsOpen(true);
  };

  const openEditModal = (product: Listing) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormStock(product.stock);
    setFormPrice(product.price);
    setFormStatus(product.status);
    setIsOpen(true);
  };

  const handleSave = () => {
    if (editingProduct) {
      // Update
      setProducts(products.map(p => p.id === editingProduct.id ? {
        ...p,
        name: formName,
        stock: formStock,
        price: formPrice,
        status: formStatus
      } : p));
    } else {
      // Create
      const newProduct: Listing = {
        id: Math.random().toString(36).substr(2, 9),
        name: formName,
        stock: formStock,
        price: formPrice.startsWith("€") ? formPrice : `€${formPrice}`,
        status: formStatus
      };
      setProducts([...products, newProduct]);
    }
    setIsOpen(false);
  };

  const handleDelete = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-6 sm:space-y-8 pb-10 px-4 sm:px-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 sm:gap-4">
        <div className="text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-800 tracking-tight">My Listings</h1>
          <p className="text-zinc-500 mt-1 text-sm sm:text-base font-medium leading-relaxed">Manage your marketplace product listings</p>
        </div>
        <button
          onClick={openAddModal}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 bg-[#D3AB50] text-white rounded-xl sm:rounded-sm cursor-pointer text-sm font-bold shadow-xl shadow-[#D3AB50]/20 hover:brightness-110 active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          Add Listing
        </button>
      </div>

      <div className="bg-white rounded-2xl sm:rounded-xl shadow-sm border border-zinc-100 overflow-hidden">
        <div className="px-5 py-5 sm:px-8 sm:py-6 border-b border-zinc-100 bg-zinc-50/10">
          <h2 className="text-[13px] sm:text-sm font-bold text-zinc-800 uppercase tracking-widest text-center sm:text-left">All Listings ({products.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50/20 text-zinc-400">
                <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest leading-none">Product Name</th>
                <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest leading-none">Stock</th>
                <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest leading-none">Price</th>
                <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest leading-none">Status</th>
                <th className="px-8 py-5 text-[11px] font-bold uppercase tracking-widest leading-none text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {products.map((item) => (
                <tr key={item.id} className="hover:bg-zinc-50/40 transition-colors group">
                  <td className="px-8 py-5 text-sm font-bold text-zinc-700 whitespace-nowrap">{item.name}</td>
                  <td className="px-8 py-5 text-sm font-medium text-zinc-500">{item.stock}</td>
                  <td className="px-8 py-5 text-sm font-bold text-zinc-900 tabular-nums">{item.price}</td>
                  <td className="px-8 py-5">
                    <span className={cn(
                      "inline-flex items-center px-2.5 py-1 rounded-md text-[9px] font-black tracking-widest",
                      item.status === "ACTIVE"
                        ? "bg-emerald-50 text-emerald-500"
                        : "bg-rose-50 text-rose-500"
                    )}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => openEditModal(item)}
                        className="p-2 text-blue-500 cursor-pointer hover:bg-blue-50 rounded-sm transition-colors"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-2 text-rose-500 cursor-pointer hover:bg-rose-50 rounded-sm transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CRUD Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-2xl bg-white p-8">
          <DialogHeader className="mb-6">
            <DialogTitle className="text-2xl font-bold text-zinc-800">
              {editingProduct ? "Edit Listing" : "Add New Listing"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                className="h-12 rounded-xl bg-[#FCFBF8] border-zinc-100"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="stock">Stock Quantity</Label>
                <Input
                  id="stock"
                  type="number"
                  value={formStock}
                  onChange={(e) => setFormStock(parseInt(e.target.value) || 0)}
                  className="h-12 rounded-xl bg-[#FCFBF8] border-zinc-100"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price (€)</Label>
                <Input
                  id="price"
                  value={formPrice}
                  onChange={(e) => setFormPrice(e.target.value)}
                  className="h-12 rounded-xl bg-[#FCFBF8] border-zinc-100"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <div className="flex gap-4">
                <button
                  onClick={() => setFormStatus("ACTIVE")}
                  className={cn(
                    "flex-1 h-11 rounded-xl text-xs font-bold transition-all border",
                    formStatus === "ACTIVE"
                      ? "bg-emerald-50 text-emerald-500 border-emerald-200"
                      : "bg-[#FCFBF8] text-zinc-400 border-zinc-100"
                  )}
                >
                  ACTIVE
                </button>
                <button
                  onClick={() => setFormStatus("OUT OF STOCK")}
                  className={cn(
                    "flex-1 h-11 rounded-xl text-xs font-bold transition-all border",
                    formStatus === "OUT OF STOCK"
                      ? "bg-rose-50 text-rose-500 border-rose-200"
                      : "bg-[#FCFBF8] text-zinc-400 border-zinc-100"
                  )}
                >
                  OUT OF STOCK
                </button>
              </div>
            </div>
          </div>

          <DialogFooter className="mt-8 flex gap-3">
            <Button
              variant="outline"
              onClick={() => setIsOpen(false)}
              className="flex-1 h-12 rounded-xl font-bold"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="flex-1 bg-[#D3AB50] hover:bg-[#B89442] text-white h-12 rounded-xl font-bold gap-2"
            >
              <Save className="w-4 h-4" />
              {editingProduct ? "Update Listing" : "Save Listing"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
