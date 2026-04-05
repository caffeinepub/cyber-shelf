import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  ArrowLeft,
  Loader2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useActor } from "../hooks/useActor";

function formatPrice(priceCents: bigint): string {
  return `Rs. ${(priceCents / 100n).toString()}`;
}

function getProductImage(name: string): string {
  const map: Record<string, string> = {
    "Premium Airpods Pro 2": "/assets/generated/airpods-pro2.dim_600x500.png",
    "Cyber Transparent Earbuds":
      "/assets/generated/cyber-transparent-earbuds.dim_800x800.jpg",
  };
  return map[name] ?? "/assets/generated/airpods-pro2.dim_600x500.png";
}

type DrawerView = "cart" | "checkout" | "success";

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    totalItems,
    totalCents,
  } = useCart();

  const { actor } = useActor();

  const [view, setView] = useState<DrawerView>("cart");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetDrawer = () => {
    setView("cart");
    setCustomerName("");
    setCustomerPhone("");
    setError(null);
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) resetDrawer();
    setIsCartOpen(open);
  };

  const handlePlaceOrder = async () => {
    if (!actor) return;
    if (!customerName.trim() || !customerPhone.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      const orderItems = items.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        quantity: BigInt(item.quantity),
        priceCents: item.product.priceCents,
      }));
      await actor.submitOrder(
        customerName.trim(),
        customerPhone.trim(),
        orderItems,
        totalCents,
      );
      setView("success");
      // Clear cart + close after 2 seconds
      setTimeout(() => {
        for (const item of items) removeFromCart(item.product.id);
        handleOpenChange(false);
      }, 2000);
    } catch (_err) {
      setError("Failed to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={handleOpenChange}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md flex flex-col p-0"
        data-ocid="cart.sheet"
      >
        <SheetHeader
          className="px-6 py-5 border-b"
          style={{ borderColor: "oklch(0.908 0.006 256)" }}
        >
          <SheetTitle className="flex items-center gap-2 text-lg font-bold">
            {view === "checkout" && (
              <button
                type="button"
                onClick={() => setView("cart")}
                className="p-1 -ml-1 rounded-lg hover:bg-muted transition-colors"
                aria-label="Back to cart"
                data-ocid="cart.cancel_button"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <ShoppingBag className="w-5 h-5" />
            {view === "checkout"
              ? "Checkout"
              : view === "success"
                ? "Order Placed!"
                : "Your Bag"}
            {view === "cart" && totalItems > 0 && (
              <span
                className="ml-1 text-xs font-semibold px-2 py-0.5 rounded-full"
                style={{
                  backgroundColor: "oklch(0.128 0.014 256)",
                  color: "white",
                }}
              >
                {totalItems}
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {/* === CART VIEW === */}
        {view === "cart" && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center h-full text-center py-16"
                  data-ocid="cart.empty_state"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                    style={{ backgroundColor: "oklch(0.965 0.004 256)" }}
                  >
                    <ShoppingBag
                      className="w-8 h-8"
                      style={{ color: "oklch(0.72 0.008 256)" }}
                    />
                  </div>
                  <p
                    className="font-semibold mb-1"
                    style={{ color: "oklch(0.128 0.014 256)" }}
                  >
                    Your bag is empty
                  </p>
                  <p
                    className="text-sm"
                    style={{ color: "oklch(0.46 0.009 256)" }}
                  >
                    Add some products to get started
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item, i) => (
                    <li
                      key={item.product.id.toString()}
                      className="flex gap-4 py-4 border-b last:border-0"
                      style={{ borderColor: "oklch(0.908 0.006 256)" }}
                      data-ocid={`cart.item.${i + 1}`}
                    >
                      <div
                        className="w-20 h-20 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden"
                        style={{
                          background:
                            "linear-gradient(135deg, oklch(0.97 0.004 256) 0%, oklch(0.93 0.014 285) 100%)",
                        }}
                      >
                        <img
                          src={getProductImage(item.product.name)}
                          alt={item.product.name}
                          className="w-16 h-16 object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p
                          className="font-semibold text-sm leading-tight mb-1 truncate"
                          style={{ color: "oklch(0.128 0.014 256)" }}
                        >
                          {item.product.name}
                        </p>
                        <p
                          className="text-base font-bold mb-3"
                          style={{ color: "oklch(0.128 0.014 256)" }}
                        >
                          {formatPrice(
                            item.product.priceCents * BigInt(item.quantity),
                          )}
                        </p>

                        <div className="flex items-center gap-2">
                          <div
                            className="flex items-center rounded-lg border overflow-hidden"
                            style={{ borderColor: "oklch(0.908 0.006 256)" }}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity - 1,
                                )
                              }
                              className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
                              aria-label="Decrease quantity"
                              data-ocid={`cart.secondary_button.${i + 1}`}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-sm font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity + 1,
                                )
                              }
                              className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
                              aria-label="Increase quantity"
                              data-ocid={`cart.primary_button.${i + 1}`}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.product.id)}
                            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-destructive/10 transition-colors"
                            style={{ color: "oklch(0.57 0.19 27)" }}
                            aria-label="Remove item"
                            data-ocid={`cart.delete_button.${i + 1}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div
                className="px-6 py-5 border-t"
                style={{ borderColor: "oklch(0.908 0.006 256)" }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="text-sm font-medium"
                    style={{ color: "oklch(0.46 0.009 256)" }}
                  >
                    Subtotal
                  </span>
                  <span
                    className="text-lg font-bold"
                    style={{ color: "oklch(0.128 0.014 256)" }}
                  >
                    {formatPrice(totalCents)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setView("checkout")}
                  className="w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98]"
                  style={{ backgroundColor: "oklch(0.128 0.014 256)" }}
                  data-ocid="cart.submit_button"
                >
                  Checkout
                </button>
                <p
                  className="text-center text-xs mt-3"
                  style={{ color: "oklch(0.72 0.008 256)" }}
                >
                  We&apos;ll contact you to confirm your order
                </p>
              </div>
            )}
          </>
        )}

        {/* === CHECKOUT VIEW === */}
        {view === "checkout" && (
          <div className="flex-1 flex flex-col px-6 py-6">
            <p
              className="text-sm mb-6"
              style={{ color: "oklch(0.46 0.009 256)" }}
            >
              Fill in your details and we&apos;ll contact you to confirm your
              order.
            </p>

            <div className="space-y-4 flex-1">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-sm font-semibold mb-1.5"
                  style={{ color: "oklch(0.128 0.014 256)" }}
                >
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 transition-all"
                  style={{
                    borderColor: "oklch(0.908 0.006 256)",
                    color: "oklch(0.128 0.014 256)",
                    backgroundColor: "white",
                  }}
                  data-ocid="cart.input"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-sm font-semibold mb-1.5"
                  style={{ color: "oklch(0.128 0.014 256)" }}
                >
                  Phone Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="e.g. 03XX-XXXXXXX"
                  className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 transition-all"
                  style={{
                    borderColor: "oklch(0.908 0.006 256)",
                    color: "oklch(0.128 0.014 256)",
                    backgroundColor: "white",
                  }}
                  data-ocid="cart.input"
                />
              </div>

              {error && (
                <p
                  className="text-sm font-medium"
                  style={{ color: "oklch(0.57 0.19 27)" }}
                  data-ocid="cart.error_state"
                >
                  {error}
                </p>
              )}
            </div>

            <div
              className="border-t pt-5 mt-6"
              style={{ borderColor: "oklch(0.908 0.006 256)" }}
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className="text-sm font-medium"
                  style={{ color: "oklch(0.46 0.009 256)" }}
                >
                  Total
                </span>
                <span
                  className="text-lg font-bold"
                  style={{ color: "oklch(0.128 0.014 256)" }}
                >
                  {formatPrice(totalCents)}
                </span>
              </div>
              <button
                type="button"
                onClick={handlePlaceOrder}
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-60 flex items-center justify-center gap-2"
                style={{ backgroundColor: "oklch(0.128 0.014 256)" }}
                data-ocid="cart.confirm_button"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {isSubmitting ? "Placing Order..." : "Place Order"}
              </button>
            </div>
          </div>
        )}

        {/* === SUCCESS VIEW === */}
        {view === "success" && (
          <div
            className="flex-1 flex flex-col items-center justify-center text-center px-8"
            data-ocid="cart.success_state"
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
              style={{ backgroundColor: "oklch(0.92 0.1 145)" }}
            >
              <svg
                className="w-8 h-8"
                aria-label="Order confirmed"
                role="img"
                style={{ color: "oklch(0.42 0.18 145)" }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3
              className="text-xl font-bold mb-2"
              style={{ color: "oklch(0.128 0.014 256)" }}
            >
              Order Placed!
            </h3>
            <p className="text-sm" style={{ color: "oklch(0.46 0.009 256)" }}>
              We&apos;ll contact you shortly to confirm your order.
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
