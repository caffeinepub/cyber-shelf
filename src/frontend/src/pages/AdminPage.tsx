import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Loader2, LogOut, ShieldAlert, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import type { Order } from "../backend.d";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

function formatDate(nanoseconds: bigint): string {
  return new Date(Number(nanoseconds / 1_000_000n)).toLocaleString();
}

function formatPrice(priceCents: bigint): string {
  return `Rs. ${(priceCents / 100n).toString()}`;
}

function formatItems(items: Order["items"]): string {
  return items.map((i) => `${i.quantity}x ${i.productName}`).join(", ");
}

function getStatusColor(status: string) {
  if (status === "confirmed") return "oklch(0.42 0.18 145)";
  if (status === "cancelled") return "oklch(0.57 0.19 27)";
  return "oklch(0.46 0.009 256)";
}

type AdminState =
  | "loading"
  | "unauthenticated"
  | "checking"
  | "denied"
  | "ready";

export function AdminPage() {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const { actor, isFetching } = useActor();

  const [adminState, setAdminState] = useState<AdminState>("loading");
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  const isLoggingIn = loginStatus === "logging-in";

  // Determine auth state
  useEffect(() => {
    if (loginStatus === "idle" && !identity) {
      setAdminState("unauthenticated");
      return;
    }
    if (loginStatus === "logging-in") {
      setAdminState("loading");
      return;
    }
    if (identity && actor && !isFetching) {
      setAdminState("checking");
      actor
        .isCallerAdmin()
        .then((isAdmin) => {
          if (isAdmin) {
            setAdminState("ready");
          } else {
            setAdminState("denied");
          }
        })
        .catch(() => setAdminState("denied"));
    }
  }, [identity, actor, isFetching, loginStatus]);

  // Fetch orders once admin confirmed
  useEffect(() => {
    if (adminState !== "ready" || !actor) return;
    setOrdersLoading(true);
    setOrdersError(null);
    actor
      .getAllOrders()
      .then((data) => {
        const sorted = [...data].sort((a, b) =>
          Number(b.createdAt - a.createdAt),
        );
        setOrders(sorted);
      })
      .catch(() => setOrdersError("Failed to load orders."))
      .finally(() => setOrdersLoading(false));
  }, [adminState, actor]);

  const handleSignOut = () => {
    clear();
    setAdminState("unauthenticated");
    setOrders([]);
  };

  // ---- Unauthenticated ----
  if (adminState === "unauthenticated") {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-4"
        style={{ backgroundColor: "oklch(0.97 0.004 256)" }}
        data-ocid="admin.page"
      >
        <div
          className="w-full max-w-sm rounded-2xl p-8 text-center"
          style={{
            backgroundColor: "white",
            boxShadow:
              "0 4px 24px 0 oklch(0.128 0.014 256 / 0.1), 0 1px 4px 0 oklch(0.128 0.014 256 / 0.06)",
          }}
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
            style={{ backgroundColor: "oklch(0.965 0.004 256)" }}
          >
            <ShieldCheck
              className="w-7 h-7"
              style={{ color: "oklch(0.218 0.009 258)" }}
            />
          </div>
          <h1
            className="text-2xl font-bold mb-2"
            style={{ color: "oklch(0.128 0.014 256)" }}
          >
            Admin Panel
          </h1>
          <p
            className="text-sm mb-7"
            style={{ color: "oklch(0.46 0.009 256)" }}
          >
            Sign in to view and manage all orders from the Cyber Shelf store.
          </p>
          <Button
            onClick={login}
            disabled={isLoggingIn}
            className="w-full py-3 text-sm font-semibold rounded-xl"
            style={{
              backgroundColor: "oklch(0.128 0.014 256)",
              color: "white",
            }}
            data-ocid="admin.primary_button"
          >
            {isLoggingIn && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {isLoggingIn ? "Signing in..." : "Sign In"}
          </Button>
          <a
            href="#/"
            className="inline-block mt-4 text-sm transition-colors hover:underline"
            style={{ color: "oklch(0.46 0.009 256)" }}
            data-ocid="admin.link"
          >
            ← Back to store
          </a>
        </div>
      </div>
    );
  }

  // ---- Loading / Checking ----
  if (adminState === "loading" || adminState === "checking") {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "oklch(0.97 0.004 256)" }}
        data-ocid="admin.loading_state"
      >
        <div className="flex flex-col items-center gap-3">
          <Loader2
            className="w-8 h-8 animate-spin"
            style={{ color: "oklch(0.218 0.009 258)" }}
          />
          <p className="text-sm" style={{ color: "oklch(0.46 0.009 256)" }}>
            {adminState === "checking" ? "Verifying access..." : "Loading..."}
          </p>
        </div>
      </div>
    );
  }

  // ---- Access Denied ----
  if (adminState === "denied") {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-4"
        style={{ backgroundColor: "oklch(0.97 0.004 256)" }}
        data-ocid="admin.error_state"
      >
        <div
          className="w-full max-w-sm rounded-2xl p-8 text-center"
          style={{
            backgroundColor: "white",
            boxShadow:
              "0 4px 24px 0 oklch(0.128 0.014 256 / 0.1), 0 1px 4px 0 oklch(0.128 0.014 256 / 0.06)",
          }}
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
            style={{ backgroundColor: "oklch(0.97 0.03 27)" }}
          >
            <ShieldAlert
              className="w-7 h-7"
              style={{ color: "oklch(0.57 0.19 27)" }}
            />
          </div>
          <h2
            className="text-xl font-bold mb-2"
            style={{ color: "oklch(0.128 0.014 256)" }}
          >
            Access Denied
          </h2>
          <p
            className="text-sm mb-7"
            style={{ color: "oklch(0.46 0.009 256)" }}
          >
            Your account does not have admin privileges.
          </p>
          <Button
            variant="outline"
            onClick={handleSignOut}
            className="w-full py-3 text-sm font-semibold rounded-xl"
            data-ocid="admin.secondary_button"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>
    );
  }

  // ---- Admin Ready ----
  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "oklch(0.97 0.004 256)" }}
      data-ocid="admin.page"
    >
      {/* Header */}
      <header
        className="sticky top-0 z-40 border-b px-6 py-4 flex items-center justify-between"
        style={{
          backgroundColor: "oklch(0.218 0.009 258)",
          borderColor: "oklch(0.28 0.01 258)",
        }}
      >
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center">
            <span className="text-xs font-bold text-black leading-none">C</span>
          </div>
          <div>
            <h1
              className="text-base font-bold leading-none"
              style={{ color: "oklch(0.92 0.006 256)" }}
            >
              Cyber Shelf
            </h1>
            <span
              className="text-xs"
              style={{ color: "oklch(0.52 0.006 256)" }}
            >
              Admin Panel
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span
            className="hidden sm:block text-xs"
            style={{ color: "oklch(0.52 0.006 256)" }}
          >
            {identity?.getPrincipal().toString().slice(0, 16)}...
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSignOut}
            className="text-xs rounded-lg hover:bg-white/10"
            style={{ color: "oklch(0.72 0.008 256)" }}
            data-ocid="admin.secondary_button"
          >
            <LogOut className="w-3.5 h-3.5 mr-1.5" />
            Sign Out
          </Button>
          <a
            href="#/"
            className="text-xs transition-colors hover:text-white"
            style={{ color: "oklch(0.52 0.006 256)" }}
            data-ocid="admin.link"
          >
            ← Store
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h2
            className="text-2xl font-bold"
            style={{ color: "oklch(0.128 0.014 256)" }}
          >
            Orders
          </h2>
          <p
            className="text-sm mt-1"
            style={{ color: "oklch(0.46 0.009 256)" }}
          >
            All customer orders submitted through the store.
          </p>
        </div>

        {ordersLoading && (
          <div
            className="flex items-center justify-center py-20"
            data-ocid="admin.loading_state"
          >
            <Loader2
              className="w-6 h-6 animate-spin"
              style={{ color: "oklch(0.46 0.009 256)" }}
            />
          </div>
        )}

        {ordersError && (
          <div
            className="rounded-xl border px-5 py-4 text-sm"
            style={{
              borderColor: "oklch(0.87 0.06 27)",
              backgroundColor: "oklch(0.97 0.03 27)",
              color: "oklch(0.57 0.19 27)",
            }}
            data-ocid="admin.error_state"
          >
            {ordersError}
          </div>
        )}

        {!ordersLoading && !ordersError && orders.length === 0 && (
          <div
            className="rounded-2xl border text-center py-20"
            style={{
              borderColor: "oklch(0.908 0.006 256)",
              backgroundColor: "white",
            }}
            data-ocid="admin.empty_state"
          >
            <svg
              className="w-12 h-12 mx-auto"
              aria-label="No orders"
              role="img"
              style={{ color: "oklch(0.82 0.006 256)" }}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <p
              className="mt-4 font-semibold"
              style={{ color: "oklch(0.128 0.014 256)" }}
            >
              No orders yet
            </p>
            <p
              className="text-sm mt-1"
              style={{ color: "oklch(0.46 0.009 256)" }}
            >
              Orders from your store will appear here.
            </p>
          </div>
        )}

        {!ordersLoading && !ordersError && orders.length > 0 && (
          <div
            className="rounded-2xl border overflow-hidden"
            style={{
              borderColor: "oklch(0.908 0.006 256)",
              backgroundColor: "white",
            }}
            data-ocid="admin.table"
          >
            <Table>
              <TableHeader>
                <TableRow style={{ backgroundColor: "oklch(0.965 0.004 256)" }}>
                  <TableHead
                    className="font-semibold text-xs uppercase tracking-wide"
                    style={{ color: "oklch(0.46 0.009 256)" }}
                  >
                    Order ID
                  </TableHead>
                  <TableHead
                    className="font-semibold text-xs uppercase tracking-wide"
                    style={{ color: "oklch(0.46 0.009 256)" }}
                  >
                    Customer
                  </TableHead>
                  <TableHead
                    className="font-semibold text-xs uppercase tracking-wide"
                    style={{ color: "oklch(0.46 0.009 256)" }}
                  >
                    Phone
                  </TableHead>
                  <TableHead
                    className="font-semibold text-xs uppercase tracking-wide"
                    style={{ color: "oklch(0.46 0.009 256)" }}
                  >
                    Items
                  </TableHead>
                  <TableHead
                    className="font-semibold text-xs uppercase tracking-wide"
                    style={{ color: "oklch(0.46 0.009 256)" }}
                  >
                    Total
                  </TableHead>
                  <TableHead
                    className="font-semibold text-xs uppercase tracking-wide"
                    style={{ color: "oklch(0.46 0.009 256)" }}
                  >
                    Date
                  </TableHead>
                  <TableHead
                    className="font-semibold text-xs uppercase tracking-wide"
                    style={{ color: "oklch(0.46 0.009 256)" }}
                  >
                    Status
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order, i) => (
                  <TableRow
                    key={order.id.toString()}
                    className="hover:bg-muted/40 transition-colors"
                    data-ocid={`admin.row.${i + 1}`}
                  >
                    <TableCell
                      className="font-mono text-xs"
                      style={{ color: "oklch(0.46 0.009 256)" }}
                    >
                      #{order.id.toString()}
                    </TableCell>
                    <TableCell
                      className="font-semibold text-sm"
                      style={{ color: "oklch(0.128 0.014 256)" }}
                    >
                      {order.customerName}
                    </TableCell>
                    <TableCell
                      className="text-sm"
                      style={{ color: "oklch(0.46 0.009 256)" }}
                    >
                      {order.customerPhone}
                    </TableCell>
                    <TableCell
                      className="text-sm max-w-[200px] truncate"
                      style={{ color: "oklch(0.46 0.009 256)" }}
                      title={formatItems(order.items)}
                    >
                      {formatItems(order.items)}
                    </TableCell>
                    <TableCell
                      className="font-bold text-sm"
                      style={{ color: "oklch(0.128 0.014 256)" }}
                    >
                      {formatPrice(order.totalCents)}
                    </TableCell>
                    <TableCell
                      className="text-sm whitespace-nowrap"
                      style={{ color: "oklch(0.46 0.009 256)" }}
                    >
                      {formatDate(order.createdAt)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className="text-xs capitalize"
                        style={{
                          color: getStatusColor(order.status),
                        }}
                      >
                        {order.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </main>
    </div>
  );
}
