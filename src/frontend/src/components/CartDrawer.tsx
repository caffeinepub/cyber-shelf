import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

function formatPrice(priceCents: bigint): string {
  return `$${(priceCents / 100n).toString()}`;
}

function getProductImage(name: string): string {
  const map: Record<string, string> = {
    AirPods: "/assets/generated/airpods-3gen.dim_600x500.png",
    "AirPods Pro": "/assets/generated/airpods-pro2.dim_600x500.png",
    "AirPods Max": "/assets/generated/airpods-max.dim_600x500.png",
  };
  for (const [key, src] of Object.entries(map)) {
    if (name.toLowerCase().includes(key.toLowerCase())) return src;
  }
  return "/assets/generated/airpods-3gen.dim_600x500.png";
}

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

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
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
            <ShoppingBag className="w-5 h-5" />
            Your Bag
            {totalItems > 0 && (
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

        {/* Cart items */}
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
              <p className="text-sm" style={{ color: "oklch(0.46 0.009 256)" }}>
                Add some AirPods to get started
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
                  {/* Image */}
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

                  {/* Info */}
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

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2">
                      <div
                        className="flex items-center rounded-lg border overflow-hidden"
                        style={{ borderColor: "oklch(0.908 0.006 256)" }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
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
                            updateQuantity(item.product.id, item.quantity + 1)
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

        {/* Footer: subtotal + checkout */}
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
              Taxes and shipping calculated at checkout
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
