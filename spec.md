# Cyber Shelf

## Current State
- Backend has 3 original AirPods products (AirPods 3rd gen, AirPods Pro 2nd gen, AirPods Max) with USD prices
- Frontend fallback has the 2 correct products (Premium Airpods Pro 2, Cyber Transparent Earbuds) with correct prices
- ProductCard image map references wrong filenames (premium-airpods-pro-2.dim_800x800.jpg which doesn't exist)
- CartDrawer image map still uses old 3-product names
- CartDrawer formatPrice uses `$` instead of `Rs.`
- No order management or admin panel exists

## Requested Changes (Diff)

### Add
- Order submission: when user checks out from cart, save order to backend (customer name, phone, items, total, timestamp)
- Admin panel page (route `/admin`) protected by Internet Identity login -- shows list of all orders with order details
- Backend: Order type and submitOrder / getOrders / getAllOrders functions

### Modify
- Backend: Replace 3 products with exactly 2: "Premium Airpods Pro 2" (195000 paise = Rs.1950) and "Cyber Transparent Earbuds" (175000 paise = Rs.1750)
- ProductCard: Fix image map -- "Premium Airpods Pro 2" → `/assets/generated/airpods-pro2.dim_600x500.png`, "Cyber Transparent Earbuds" → `/assets/generated/cyber-transparent-earbuds.dim_800x800.jpg`
- CartDrawer: Fix image map to use same correct product names and paths; fix formatPrice to use `Rs.` instead of `$`
- CartDrawer: Add checkout flow that collects customer name + phone, then submits order to backend
- App.tsx: Add admin route

### Remove
- Nothing from visible UI; old product stubs from backend

## Implementation Plan
1. Update backend main.mo: replace products data, add Order type, add submitOrder/getOrders endpoints
2. Regenerate backend bindings (backend.d.ts)
3. Fix ProductCard.tsx image map
4. Fix CartDrawer.tsx image map and price formatting; add checkout form that submits order
5. Create AdminPage.tsx with II login, order list view
6. Update App.tsx to include admin route
