import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart2, Plus, Search, Shield } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const SAMPLE_USERS = [
  {
    id: 1,
    name: "Priya S",
    email: "priya@email.com",
    balance: 2450,
    refs: 12,
    kyc: "full",
    joined: "Jan 1",
    flagged: false,
  },
  {
    id: 2,
    name: "Rahul M",
    email: "rahul@email.com",
    balance: 2100,
    refs: 8,
    kyc: "mini",
    joined: "Jan 3",
    flagged: false,
  },
  {
    id: 3,
    name: "Anjali K",
    email: "anjali@email.com",
    balance: 1890,
    refs: 15,
    kyc: "full",
    joined: "Jan 5",
    flagged: false,
  },
  {
    id: 4,
    name: "Vikram P",
    email: "vikram@email.com",
    balance: 1650,
    refs: 45,
    kyc: "full",
    joined: "Dec 28",
    flagged: true,
  },
  {
    id: 5,
    name: "Sunita R",
    email: "sunita@email.com",
    balance: 1420,
    refs: 38,
    kyc: "mini",
    joined: "Dec 30",
    flagged: false,
  },
  {
    id: 6,
    name: "Amit B",
    email: "amit@email.com",
    balance: 1200,
    refs: 22,
    kyc: "none",
    joined: "Jan 7",
    flagged: false,
  },
  {
    id: 7,
    name: "Deepa N",
    email: "deepa@email.com",
    balance: 1050,
    refs: 18,
    kyc: "mini",
    joined: "Jan 8",
    flagged: true,
  },
  {
    id: 8,
    name: "Kiran J",
    email: "kiran@email.com",
    balance: 980,
    refs: 12,
    kyc: "full",
    joined: "Jan 9",
    flagged: false,
  },
  {
    id: 9,
    name: "Meera S",
    email: "meera@email.com",
    balance: 870,
    refs: 9,
    kyc: "none",
    joined: "Jan 10",
    flagged: false,
  },
  {
    id: 10,
    name: "Arjun T",
    email: "arjun@email.com",
    balance: 760,
    refs: 7,
    kyc: "mini",
    joined: "Jan 11",
    flagged: false,
  },
];

const INIT_PRODUCTS = [
  {
    id: 1,
    title: "boAt Rockerz Earphones",
    platform: "Amazon",
    reward: "₹0.10",
  },
  {
    id: 2,
    title: "Noise ColorFit Watch",
    platform: "Flipkart",
    reward: "₹0.10",
  },
  { id: 3, title: "Redmi Note 13 Case", platform: "Amazon", reward: "₹0.10" },
  {
    id: 4,
    title: "Fastrack Sunglasses",
    platform: "Flipkart",
    reward: "₹0.10",
  },
];

const INIT_WITHDRAWALS: Array<{
  id: number;
  user: string;
  amount: string;
  method: string;
  date: string;
  status: "pending" | "approved" | "rejected";
}> = [
  {
    id: 1,
    user: "Priya S",
    amount: "₹500",
    method: "UPI",
    date: "Jan 12",
    status: "pending",
  },
  {
    id: 2,
    user: "Rahul M",
    amount: "₹200",
    method: "Paytm",
    date: "Jan 11",
    status: "pending",
  },
  {
    id: 3,
    user: "Anjali K",
    amount: "₹350",
    method: "UPI",
    date: "Jan 10",
    status: "pending",
  },
];

const FLAGGED = [
  { name: "Vikram P", reason: "Multiple accounts detected", date: "Jan 5" },
  { name: "Deepa N", reason: "Suspicious referral pattern", date: "Jan 8" },
  {
    name: "Unknown",
    reason: "VPN usage detected during claims",
    date: "Jan 10",
  },
];

const WEEK_DATA = [320, 450, 380, 520, 480, 610, 550];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pwInput, setPwInput] = useState("");
  const [pwError, setPwError] = useState("");
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState(INIT_PRODUCTS);
  const [withdrawals, setWithdrawals] = useState(INIT_WITHDRAWALS);
  const [flagged, setFlagged] = useState(FLAGGED);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    title: "",
    platform: "Amazon",
    reward: "₹0.10",
  });

  const login = () => {
    if (pwInput === "admin123") {
      setAuthed(true);
      setPwError("");
    } else {
      setPwError("Wrong password");
    }
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-sm">
          <div className="text-center mb-6">
            <Shield className="w-12 h-12 mx-auto text-brand-purple mb-3" />
            <h1 className="font-bold text-2xl">Admin Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">Restricted access</p>
          </div>
          <Input
            type="password"
            placeholder="Enter admin password"
            value={pwInput}
            onChange={(e) => setPwInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && login()}
            className="mb-3"
            data-ocid="admin.password_input"
          />
          {pwError && <p className="text-red-500 text-xs mb-3">{pwError}</p>}
          <Button
            onClick={login}
            className="w-full bg-brand-purple text-white"
            data-ocid="admin.login_button"
          >
            Access Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const filteredUsers = SAMPLE_USERS.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()),
  );

  const updateWithdrawal = (id: number, status: "approved" | "rejected") => {
    setWithdrawals((prev) =>
      prev.map((w) => (w.id === id ? { ...w, status } : w)),
    );
    toast.success(`Withdrawal ${status}`);
  };

  const addProduct = () => {
    setProducts((prev) => [...prev, { id: Date.now(), ...newProduct }]);
    setShowAddProduct(false);
    setNewProduct({ title: "", platform: "Amazon", reward: "₹0.10" });
    toast.success("Product added");
  };

  const removeProduct = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    toast.success("Product removed");
  };

  const maxBar = Math.max(...WEEK_DATA);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-brand-purple text-white px-4 py-3 flex items-center gap-3">
        <Shield className="w-6 h-6" />
        <h1 className="font-bold text-xl">CashPe Admin</h1>
        <span className="ml-auto text-purple-200 text-sm">
          Password protected
        </span>
      </header>

      <div className="max-w-4xl mx-auto p-4">
        <Tabs defaultValue="analytics">
          <TabsList className="w-full flex-wrap h-auto gap-1 mb-4">
            <TabsTrigger value="analytics" data-ocid="admin.analytics_tab">
              <BarChart2 className="w-4 h-4 mr-1" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="users" data-ocid="admin.users_tab">
              Users
            </TabsTrigger>
            <TabsTrigger value="products" data-ocid="admin.products_tab">
              Products
            </TabsTrigger>
            <TabsTrigger value="withdrawals" data-ocid="admin.withdrawals_tab">
              Withdrawals
            </TabsTrigger>
            <TabsTrigger value="fraud" data-ocid="admin.fraud_tab">
              Fraud
            </TabsTrigger>
          </TabsList>

          {/* Analytics */}
          <TabsContent value="analytics">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
              {[
                { label: "DAU", value: "150", icon: "👥" },
                { label: "Total Distributed", value: "₹45,230", icon: "💰" },
                { label: "Top Earner", value: "Priya S", icon: "🏆" },
                { label: "Conversion", value: "34.2%", icon: "📈" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                >
                  <p className="text-2xl">{stat.icon}</p>
                  <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                  <p className="font-bold text-gray-800 text-lg">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <h3 className="font-semibold mb-4">
                Weekly Earnings Distribution
              </h3>
              <div className="flex items-end gap-2 h-32">
                {WEEK_DATA.map((v, wi) => (
                  <div
                    key={DAYS[wi]}
                    className="flex-1 flex flex-col items-center gap-1"
                  >
                    <span className="text-xs text-gray-500">₹{v}</span>
                    <div
                      className="w-full bg-brand-purple rounded-t"
                      style={{ height: `${(v / maxBar) * 100}px` }}
                    />
                    <span className="text-xs text-gray-400">{DAYS[wi]}</span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Users */}
          <TabsContent value="users">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 border-b border-gray-100">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search users..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9"
                    data-ocid="admin.search_input"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Balance</TableHead>
                      <TableHead>Refs</TableHead>
                      <TableHead>KYC</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((u, i) => (
                      <TableRow
                        key={u.id}
                        data-ocid={`admin.users.item.${i + 1}`}
                      >
                        <TableCell>
                          <div>
                            <p className="font-medium text-sm">{u.name}</p>
                            <p className="text-xs text-gray-400">{u.email}</p>
                          </div>
                        </TableCell>
                        <TableCell className="font-bold">
                          ₹{u.balance}
                        </TableCell>
                        <TableCell>{u.refs}</TableCell>
                        <TableCell>
                          <Badge
                            className={`text-xs border-none ${
                              u.kyc === "full"
                                ? "bg-green-100 text-green-700"
                                : u.kyc === "mini"
                                  ? "bg-blue-100 text-blue-600"
                                  : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            {u.kyc}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {u.flagged && (
                            <Badge className="bg-red-100 text-red-600 border-none text-xs">
                              🚩 Flagged
                            </Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>

          {/* Products */}
          <TabsContent value="products">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold">Affiliate Products</h3>
                <Button
                  size="sm"
                  onClick={() => setShowAddProduct(true)}
                  className="bg-brand-purple text-white"
                  data-ocid="admin.add_product_button"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add
                </Button>
              </div>
              <div className="space-y-2">
                {products.map((p, i) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0"
                    data-ocid={`admin.products.item.${i + 1}`}
                  >
                    <div className="flex-1">
                      <p className="font-medium text-sm">{p.title}</p>
                      <p className="text-xs text-gray-400">
                        {p.platform} • {p.reward}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => removeProduct(p.id)}
                      className="text-red-500 border-red-200"
                      data-ocid={`admin.products.delete_button.${i + 1}`}
                    >
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Withdrawals */}
          <TabsContent value="withdrawals">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {withdrawals.map((w, i) => (
                    <TableRow
                      key={w.id}
                      data-ocid={`admin.withdrawals.item.${i + 1}`}
                    >
                      <TableCell>{w.user}</TableCell>
                      <TableCell className="font-bold">{w.amount}</TableCell>
                      <TableCell>{w.method}</TableCell>
                      <TableCell>
                        <Badge
                          className={`text-xs border-none ${
                            w.status === "approved"
                              ? "bg-green-100 text-green-700"
                              : w.status === "rejected"
                                ? "bg-red-100 text-red-600"
                                : "bg-yellow-100 text-yellow-600"
                          }`}
                        >
                          {w.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {w.status === "pending" && (
                          <div className="flex gap-1">
                            <Button
                              size="sm"
                              onClick={() => updateWithdrawal(w.id, "approved")}
                              className="bg-brand-green text-white h-7 text-xs"
                              data-ocid={`admin.withdrawals.approve_button.${i + 1}`}
                            >
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => updateWithdrawal(w.id, "rejected")}
                              variant="outline"
                              className="text-red-500 border-red-200 h-7 text-xs"
                              data-ocid={`admin.withdrawals.reject_button.${i + 1}`}
                            >
                              Reject
                            </Button>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Fraud */}
          <TabsContent value="fraud">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
              <h3 className="font-semibold mb-4">🚩 Flagged Accounts</h3>
              <div className="space-y-3">
                {flagged.map((f, fi) => (
                  <div
                    key={f.name}
                    className="flex items-start gap-3 p-3 bg-red-50 border border-red-100 rounded-xl"
                    data-ocid={`admin.fraud.item.${fi + 1}`}
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{f.name}</p>
                      <p className="text-xs text-gray-500">{f.reason}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{f.date}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setFlagged((prev) =>
                          prev.filter((_, idx) => idx !== fi),
                        );
                        toast.success("Flag cleared");
                      }}
                      className="text-xs"
                      data-ocid={`admin.fraud.clear_button.${fi + 1}`}
                    >
                      Clear Flag
                    </Button>
                  </div>
                ))}
                {flagged.length === 0 && (
                  <div
                    className="text-center py-8"
                    data-ocid="admin.fraud.empty_state"
                  >
                    <p className="text-3xl mb-2">✅</p>
                    <p className="text-gray-500">No flagged accounts</p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Add product dialog */}
      <Dialog open={showAddProduct} onOpenChange={setShowAddProduct}>
        <DialogContent data-ocid="admin.add_product_dialog">
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <Input
              placeholder="Product title"
              value={newProduct.title}
              onChange={(e) =>
                setNewProduct({ ...newProduct, title: e.target.value })
              }
              data-ocid="admin.product_title_input"
            />
            <Input
              placeholder="Platform (Amazon/Flipkart)"
              value={newProduct.platform}
              onChange={(e) =>
                setNewProduct({ ...newProduct, platform: e.target.value })
              }
              data-ocid="admin.product_platform_input"
            />
            <Input
              placeholder="Reward amount"
              value={newProduct.reward}
              onChange={(e) =>
                setNewProduct({ ...newProduct, reward: e.target.value })
              }
              data-ocid="admin.product_reward_input"
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowAddProduct(false)}
              data-ocid="admin.add_product_cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={addProduct}
              className="bg-brand-purple text-white"
              data-ocid="admin.add_product_confirm_button"
            >
              Add Product
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
