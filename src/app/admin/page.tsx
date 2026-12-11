"use client";

import React, { useEffect, useState, useCallback } from "react";
import {
  Download,
  LogOut,
  Package,
  ShoppingCart,
  BarChart3,
  MessageSquare,
  TrendingUp,
  Users,
  Search,
  Truck,
  RotateCcw,
} from "lucide-react";

interface SalesSummary {
  totalRevenueInr: number;
  orderCounts: {
    total: number;
    paid: number;
    pending: number;
    cancelled: number;
    refunded: number;
  };
  averageOrderValueInr: number;
  refundsTotalInr: number;
  newCustomers: number;
  repeatCustomers: number;
  topProducts: { productName: string; unitsSold: number; revenueInr: number }[];
  dailySeries: { date: string; revenueInr: number; orders: number }[];
}

interface OrderRow {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  totalInr: number;
  awbCode: string | null;
  courierName: string | null;
  createdAt: string;
  customer: { name: string; email: string; phone: string };
}

interface ProductRow {
  id: string;
  name: string;
  published: boolean;
  category: { name: string };
  variants: {
    id: string;
    sku: string;
    name: string;
    priceInr: number;
    stock: number;
  }[];
}

interface EnquiryRow {
  id: string;
  type: string;
  name: string;
  email: string;
  phone: string;
  businessType: string | null;
  quantity: string | null;
  message: string;
  status: string;
  createdAt: string;
}

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [email, setEmail] = useState("admin@rinen.in");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);

  const [tab, setTab] = useState<"sales" | "orders" | "products" | "enquiries">(
    "sales"
  );
  const [summary, setSummary] = useState<SalesSummary | null>(null);
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProd, setNewProd] = useState({
    name: "",
    categoryId: "",
    description: "",
    gsm: "180",
    imageUrl: "",
    sku: "",
    size: "King",
    color: "Raw Ivory",
    priceInr: "",
    stock: "15",
  });
  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("");

  const loadData = useCallback(async () => {
    const qs = new URLSearchParams();
    if (fromDate) qs.set("from", fromDate);
    if (toDate) qs.set("to", toDate);

    const dashRes = await fetch(`/api/admin/dashboard?${qs.toString()}`);
    if (dashRes.status === 401) {
      setAuthed(false);
      return;
    }
    setAuthed(true);
    setSummary(await dashRes.json());

    const [ordRes, prodRes, enqRes] = await Promise.all([
      fetch("/api/admin/orders"),
      fetch("/api/admin/products"),
      fetch("/api/enquiries"),
    ]);
    if (ordRes.ok) setOrders((await ordRes.json()).orders || []);
    if (prodRes.ok) {
      const pData = await prodRes.json();
      setProducts(pData.products || []);
      setCategories(pData.categories || []);
    }
    if (enqRes.ok) setEnquiries((await enqRes.json()).enquiries || []);
  }, [fromDate, toDate]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      const data = await res.json();
      setLoginError(data.error || "Login failed");
      return;
    }
    loadData();
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthed(false);
  };

  const handleOrderAction = async (orderId: string, action: string) => {
    await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, action }),
    });
    loadData();
  };

  const adjustStock = async (variantId: string, stockDelta: number) => {
    await fetch("/api/admin/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ variantId, stockDelta }),
    });
    loadData();
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newProd,
        categoryId: newProd.categoryId || categories[0]?.id,
      }),
    });
    if (res.ok) {
      setShowAddProduct(false);
      setNewProd({
        name: "",
        categoryId: "",
        description: "",
        gsm: "180",
        imageUrl: "",
        sku: "",
        size: "King",
        color: "Raw Ivory",
        priceInr: "",
        stock: "15",
      });
      loadData();
    }
  };

  if (authed === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory text-espresso">
        <p className="text-xs uppercase tracking-[0.24em]">
          Loading Rinen Portal...
        </p>
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-espresso text-ivory px-5">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-3xl bg-ivory text-espresso p-8 sm:p-10 space-y-5 shadow-espresso"
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-terracotta font-semibold">
              Rinen Operations
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl mt-1">
              Admin Sign In
            </h1>
          </div>
          {loginError && (
            <p className="text-xs text-terracotta bg-terracotta/10 p-3 rounded-xl">
              {loginError}
            </p>
          )}
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Admin Email"
            className="w-full rounded-full border border-espresso/20 px-5 py-3.5 text-sm"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full rounded-full border border-espresso/20 px-5 py-3.5 text-sm"
          />
          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em] hover:bg-terracotta-light transition-colors shadow-rinen-primary"
          >
            Sign In
          </button>
        </form>
      </div>
    );
  }

  const maxRev = Math.max(
    1,
    ...(summary?.dailySeries.map((d) => d.revenueInr) || [1])
  );

  const filteredOrders = orders.filter((o) => {
    if (orderStatusFilter && o.status !== orderStatusFilter) return false;
    if (orderSearch.trim()) {
      const q = orderSearch.toLowerCase();
      return (
        o.orderNumber.toLowerCase().includes(q) ||
        o.customer.name.toLowerCase().includes(q) ||
        o.customer.email.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const navItems = [
    { id: "sales", label: "Sales Overview", icon: BarChart3 },
    { id: "orders", label: `Orders (${orders.length})`, icon: ShoppingCart },
    { id: "products", label: `Inventory (${products.length})`, icon: Package },
    {
      id: "enquiries",
      label: `Enquiries (${enquiries.length})`,
      icon: MessageSquare,
    },
  ] as const;

  return (
    <div className="min-h-screen bg-ivory text-espresso flex flex-col lg:flex-row">
      {/* LEFT SIDEBAR (DESKTOP) */}
      <aside className="lg:w-68 bg-espresso text-ivory p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-8">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-gold">
              Operations Portal
            </p>
            <h1 className="font-serif text-3xl tracking-[0.18em] mt-1">
              RINEN
            </h1>
          </div>

          <nav className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`px-4 py-3 rounded-2xl text-xs uppercase tracking-[0.14em] inline-flex items-center gap-3 transition-all whitespace-nowrap ${
                    active
                      ? "bg-terracotta text-ivory shadow-rinen-primary"
                      : "text-ivory/75 hover:bg-ivory/10 hover:text-ivory"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="hidden lg:inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl border border-ivory/20 text-xs uppercase tracking-[0.14em] text-ivory/80 hover:bg-ivory/10 transition-colors"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </aside>

      {/* MAIN WORKSPACE */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl space-y-8 overflow-y-auto">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-espresso/10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-terracotta font-semibold">
              {navItems.find((n) => n.id === tab)?.label}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-espresso mt-1">
              Operations &amp; Sales
            </h2>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="lg:hidden px-4 py-2 rounded-full border border-espresso/20 text-xs uppercase tracking-[0.14em] inline-flex items-center gap-2"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>

        {/* SALES TAB */}
        {tab === "sales" && summary && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="rounded-full border border-espresso/20 bg-sand-light/50 px-4 py-2 text-xs"
              />
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="rounded-full border border-espresso/20 bg-sand-light/50 px-4 py-2 text-xs"
              />
              <a
                href={`/api/admin/dashboard?format=csv&from=${fromDate}&to=${toDate}`}
                className="ml-auto px-5 py-2.5 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.14em] inline-flex items-center gap-2 shadow-rinen-primary hover:bg-terracotta-light transition-colors"
              >
                <Download className="w-3.5 h-3.5" /> Export CSV
              </a>
            </div>

            {/* 4 KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: "Paid Revenue",
                  val: `₹${summary.totalRevenueInr.toLocaleString("en-IN")}`,
                  sub: "Confirmed & settled",
                },
                {
                  label: "Orders (Paid / Total)",
                  val: `${summary.orderCounts.paid} / ${summary.orderCounts.total}`,
                  sub: `${summary.orderCounts.cancelled} cancelled`,
                },
                {
                  label: "Avg Order Value",
                  val: `₹${summary.averageOrderValueInr.toLocaleString("en-IN")}`,
                  sub: "Per paid order",
                },
                {
                  label: "Refunds Total",
                  val: `₹${summary.refundsTotalInr.toLocaleString("en-IN")}`,
                  sub: `${summary.orderCounts.refunded} refunded`,
                },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-2xl bg-sand-light/60 border border-espresso/10 p-5 shadow-rinen-sm hover:shadow-rinen-md transition-shadow"
                >
                  <p className="text-[11px] uppercase tracking-[0.18em] text-terracotta font-semibold">
                    {kpi.label}
                  </p>
                  <p className="font-serif text-3xl mt-1.5 tabular-nums text-espresso">
                    {kpi.val}
                  </p>
                  <p className="text-xs text-espresso/55 mt-1">{kpi.sub}</p>
                </div>
              ))}
            </div>

            {/* Daily Revenue Bar Chart */}
            <div className="rounded-3xl bg-sand-light/40 border border-espresso/10 p-6 sm:p-8 shadow-rinen-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif text-2xl text-espresso">
                  Daily Revenue
                </h3>
                <TrendingUp className="w-5 h-5 text-terracotta" />
              </div>
              {summary.dailySeries.length === 0 ? (
                <p className="text-sm text-espresso/60">
                  No paid orders in range.
                </p>
              ) : (
                <div className="flex items-end gap-4 h-48 pt-4 overflow-x-auto">
                  {summary.dailySeries.map((d) => (
                    <div
                      key={d.date}
                      className="flex flex-col items-center gap-2 min-w-[64px] group"
                    >
                      <span className="text-[10px] font-mono text-espresso/70 opacity-0 group-hover:opacity-100 transition-opacity">
                        ₹{d.revenueInr.toLocaleString("en-IN")}
                      </span>
                      <div
                        className="w-11 rounded-t-xl bg-terracotta group-hover:bg-terracotta-light transition-all duration-300"
                        style={{
                          height: `${Math.max(16, (d.revenueInr / maxRev) * 128)}px`,
                        }}
                      />
                      <span className="text-[11px] font-mono text-espresso/75">
                        {d.date.slice(5)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Top Products & Customer Mix */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-3xl bg-sand-light/40 border border-espresso/10 p-6 shadow-rinen-sm">
                <h3 className="font-serif text-2xl text-espresso mb-4">
                  Top Products
                </h3>
                <div className="space-y-3">
                  {summary.topProducts.map((tp) => (
                    <div
                      key={tp.productName}
                      className="flex items-center justify-between text-sm py-2 border-b border-espresso/10 last:border-0"
                    >
                      <div>
                        <p className="font-medium text-espresso">
                          {tp.productName}
                        </p>
                        <p className="text-xs text-espresso/60">
                          {tp.unitsSold} units sold
                        </p>
                      </div>
                      <span className="font-medium tabular-nums">
                        ₹{tp.revenueInr.toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-sand-light/40 border border-espresso/10 p-6 shadow-rinen-sm flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-espresso">
                    Customer Mix
                  </h3>
                  <Users className="w-5 h-5 text-terracotta" />
                </div>
                <div className="grid grid-cols-2 gap-4 my-6">
                  <div className="rounded-2xl bg-ivory p-4 border border-espresso/10">
                    <p className="text-xs uppercase tracking-[0.14em] text-espresso/60">
                      New
                    </p>
                    <p className="font-serif text-3xl text-espresso mt-1 tabular-nums">
                      {summary.newCustomers}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-ivory p-4 border border-espresso/10">
                    <p className="text-xs uppercase tracking-[0.14em] text-espresso/60">
                      Repeat
                    </p>
                    <p className="font-serif text-3xl text-espresso mt-1 tabular-nums">
                      {summary.repeatCustomers}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {tab === "orders" && (
          <div className="space-y-5 animate-in fade-in duration-300">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-espresso/45 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  placeholder="Search order #, name, or email..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="w-full rounded-full bg-sand-light/50 border border-espresso/15 pl-10 pr-4 py-2.5 text-sm"
                />
              </div>
              {["", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"].map(
                (st) => (
                  <button
                    key={st || "ALL"}
                    type="button"
                    onClick={() => setOrderStatusFilter(st)}
                    className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.14em] ${
                      orderStatusFilter === st
                        ? "bg-espresso text-ivory"
                        : "bg-sand-light/60 text-espresso"
                    }`}
                  >
                    {st || "All"}
                  </button>
                )
              )}
            </div>

            {filteredOrders.map((o) => (
              <div
                key={o.id}
                className="rounded-2xl bg-sand-light/50 border border-espresso/10 p-5 flex flex-wrap items-center justify-between gap-4 shadow-rinen-sm"
              >
                <div>
                  <p className="font-mono text-sm font-semibold text-espresso">
                    {o.orderNumber}
                  </p>
                  <p className="text-xs text-espresso/70 mt-0.5">
                    {o.customer.name} · {o.customer.phone} ·{" "}
                    {new Date(o.createdAt).toLocaleDateString("en-IN")}
                  </p>
                  <p className="text-xs mt-1.5">
                    Status: <strong>{o.status}</strong> · Payment:{" "}
                    <strong>{o.paymentStatus}</strong>
                    {o.awbCode ? ` · AWB: ${o.awbCode}` : ""}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium tabular-nums mr-3">
                    ₹{o.totalInr.toLocaleString("en-IN")}
                  </span>
                  {o.paymentStatus === "PAID" && !o.awbCode && (
                    <button
                      type="button"
                      onClick={() =>
                        handleOrderAction(o.id, "SEND_TO_SHIPROCKET")
                      }
                      className="px-4 py-2 rounded-full bg-espresso text-ivory text-xs inline-flex items-center gap-1.5"
                    >
                      <Truck className="w-3.5 h-3.5" /> Send to Shiprocket
                    </button>
                  )}
                  {o.status !== "CANCELLED" && (
                    <button
                      type="button"
                      onClick={() =>
                        handleOrderAction(o.id, "CANCEL_AND_REFUND")
                      }
                      className="px-4 py-2 rounded-full border border-terracotta text-terracotta text-xs inline-flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Cancel &amp; Refund
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PRODUCTS TAB */}
        {tab === "products" && (
          <div className="space-y-5 animate-in fade-in duration-300">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowAddProduct((v) => !v)}
                className="px-5 py-2.5 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.14em] hover:bg-terracotta-light transition-colors shadow-rinen-primary"
              >
                {showAddProduct ? "Close Form" : "+ Add Product"}
              </button>
            </div>

            {showAddProduct && (
              <form
                onSubmit={handleAddProduct}
                className="rounded-3xl bg-sand-light/60 border border-espresso/15 p-6 space-y-4 shadow-rinen-sm"
              >
                <h3 className="font-serif text-2xl text-espresso">
                  New Linen Product
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    required
                    placeholder="Product Name"
                    value={newProd.name}
                    onChange={(e) =>
                      setNewProd({ ...newProd, name: e.target.value })
                    }
                    className="rounded-full bg-ivory border border-espresso/20 px-5 py-3 text-sm"
                  />
                  <select
                    value={newProd.categoryId || categories[0]?.id || ""}
                    onChange={(e) =>
                      setNewProd({ ...newProd, categoryId: e.target.value })
                    }
                    className="rounded-full bg-ivory border border-espresso/20 px-5 py-3 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid sm:grid-cols-4 gap-4">
                  <input
                    required
                    placeholder="SKU (e.g. RN-NEW-01)"
                    value={newProd.sku}
                    onChange={(e) =>
                      setNewProd({ ...newProd, sku: e.target.value })
                    }
                    className="rounded-full bg-ivory border border-espresso/20 px-5 py-3 text-sm"
                  />
                  <input
                    required
                    type="number"
                    placeholder="Price (INR)"
                    value={newProd.priceInr}
                    onChange={(e) =>
                      setNewProd({ ...newProd, priceInr: e.target.value })
                    }
                    className="rounded-full bg-ivory border border-espresso/20 px-5 py-3 text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Stock"
                    value={newProd.stock}
                    onChange={(e) =>
                      setNewProd({ ...newProd, stock: e.target.value })
                    }
                    className="rounded-full bg-ivory border border-espresso/20 px-5 py-3 text-sm"
                  />
                  <input
                    type="number"
                    placeholder="GSM (e.g. 180)"
                    value={newProd.gsm}
                    onChange={(e) =>
                      setNewProd({ ...newProd, gsm: e.target.value })
                    }
                    className="rounded-full bg-ivory border border-espresso/20 px-5 py-3 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-[0.14em] text-espresso/70">
                    Upload Product Image (from your computer)
                  </label>
                  <div className="flex flex-wrap items-center gap-4">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const fd = new FormData();
                        fd.append("file", file);
                        const res = await fetch("/api/admin/upload", {
                          method: "POST",
                          body: fd,
                        });
                        if (res.ok) {
                          const data = await res.json();
                          setNewProd((prev) => ({
                            ...prev,
                            imageUrl: data.url,
                          }));
                        }
                      }}
                      className="text-xs file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:uppercase file:tracking-wider file:bg-espresso file:text-ivory hover:file:bg-terracotta file:cursor-pointer"
                    />
                    {newProd.imageUrl && (
                      <img
                        src={newProd.imageUrl}
                        alt="Preview"
                        className="w-12 h-14 object-cover rounded-xl border border-espresso/15"
                      />
                    )}
                  </div>
                </div>
                <textarea
                  rows={2}
                  placeholder="Short description..."
                  value={newProd.description}
                  onChange={(e) =>
                    setNewProd({ ...newProd, description: e.target.value })
                  }
                  className="w-full rounded-2xl bg-ivory border border-espresso/20 px-5 py-3 text-sm"
                />
                <button
                  type="submit"
                  className="px-7 py-3 rounded-full bg-espresso text-ivory text-xs uppercase tracking-[0.16em]"
                >
                  Save Product
                </button>
              </form>
            )}

            {products.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl bg-sand-light/50 border border-espresso/10 p-5 shadow-rinen-sm"
              >
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <h3 className="font-serif text-xl text-espresso">
                      {p.name}
                    </h3>
                    <p className="text-xs text-espresso/60">
                      {p.category.name}
                    </p>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {p.variants.map((v) => (
                    <div
                      key={v.id}
                      className="rounded-2xl bg-ivory border border-espresso/10 p-3.5 flex items-center justify-between text-xs"
                    >
                      <div>
                        <p className="font-medium text-espresso">{v.name}</p>
                        <p className="text-espresso/60">
                          {v.sku} · ₹{v.priceInr.toLocaleString("en-IN")}
                        </p>
                        {v.stock <= 5 && (
                          <span className="text-[10px] text-terracotta font-semibold uppercase tracking-wider">
                            Low Stock
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => adjustStock(v.id, -1)}
                          className="w-7 h-7 rounded-full border border-espresso/20 hover:bg-sand-light"
                        >
                          -
                        </button>
                        <span className="tabular-nums font-mono font-medium">
                          {v.stock}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustStock(v.id, 1)}
                          className="w-7 h-7 rounded-full border border-espresso/20 hover:bg-sand-light"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ENQUIRIES TAB */}
        {tab === "enquiries" && (
          <div className="space-y-4 animate-in fade-in duration-300">
            {enquiries.map((e) => (
              <div
                key={e.id}
                className="rounded-2xl bg-sand-light/50 border border-espresso/10 p-5 space-y-1.5 text-sm shadow-rinen-sm"
              >
                <div className="flex justify-between">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-terracotta font-semibold">
                    {e.type} · {e.status}
                  </span>
                  <span className="text-xs text-espresso/55">
                    {new Date(e.createdAt).toLocaleDateString("en-IN")}
                  </span>
                </div>
                <p className="font-medium text-espresso">
                  {e.name} ({e.email} · {e.phone})
                </p>
                {e.businessType && (
                  <p className="text-xs text-espresso/70">
                    Business: {e.businessType} · Qty: {e.quantity}
                  </p>
                )}
                <p className="text-espresso/80">{e.message}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
