import { LoaderCircle, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { products } from "@/data/products";
import { useCart } from "@/context/cart-context";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";

function App() {
  const {
    items,
    totalItems,
    subtotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    isAdding,
    isRemoving,
    isUpdating,
  } = useCart();

  return (
    <main className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-grid bg-[size:48px_48px] opacity-30" />
      <section className="container py-8 md:py-12">
        <div className="mb-8 rounded-[32px] border border-white/70 bg-white/70 p-6 shadow-glow backdrop-blur md:p-10">
          <Badge className="mb-4">Checkpoint 2 - Cart Management</Badge>
          <div className="grid gap-8 lg:grid-cols-[1.35fr_0.9fr] lg:items-end">
            <div className="space-y-4">
              <h1 className="max-w-2xl text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
                Global cart state yang responsif, terasa instan, dan tetap rapi.
              </h1>
              <p className="max-w-xl text-base leading-7 text-slate-600 md:text-lg">
                Dibangun dengan React Context API, Tailwind v3, dan komponen ala
                shadcn/ui. Quantity memakai optimistic update, sementara setiap
                operasi cart menampilkan loading state simulasi API.
              </p>
            </div>

            <Card className="border-orange-200/80 bg-slate-950 text-white shadow-none">
              <CardContent className="grid gap-4 p-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm uppercase tracking-[0.28em] text-orange-200/80">
                    Cart Snapshot
                  </span>
                  <ShoppingCart className="size-5 text-orange-300" />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-sm text-slate-300">Total item</p>
                    <p className="text-3xl font-bold">{totalItems}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-300">Subtotal</p>
                    <p className="text-3xl font-bold">{formatCurrency(subtotal)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.35fr_0.9fr]">
          <section className="grid gap-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-semibold text-slate-900">Product Catalog</h2>
                <p className="mt-2 text-slate-600">
                  Tambahkan item ke cart dan lihat loading state per aksi.
                </p>
              </div>
              <Badge variant="outline">{products.length} produk</Badge>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {products.map((product) => {
                const adding = isAdding(product.id);

                return (
                  <Card key={product.id} className="overflow-hidden border-white/80 bg-white/90">
                    <div
                      className={cn(
                        "h-40 bg-gradient-to-br",
                        product.colorClass,
                      )}
                    />
                    <CardHeader>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <CardTitle>{product.name}</CardTitle>
                          <CardDescription className="mt-1">
                            {product.category}
                          </CardDescription>
                        </div>
                        <Badge variant="secondary">Stock {product.stock}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-5">
                      <p className="min-h-14 text-sm leading-6 text-slate-600">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm text-slate-500">Harga</p>
                          <p className="text-2xl font-bold text-slate-900">
                            {formatCurrency(product.price)}
                          </p>
                        </div>
                        <Button onClick={() => void addToCart(product)} disabled={adding}>
                          {adding ? (
                            <>
                              <LoaderCircle className="animate-spin" />
                              Menambahkan...
                            </>
                          ) : (
                            "Add to Cart"
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          <aside>
            <Card className="sticky top-6 border-slate-200/80 bg-white/92">
              <CardHeader className="border-b border-border/70">
                <CardTitle>Shopping Cart</CardTitle>
                <CardDescription>
                  Update quantity langsung terasa di UI berkat optimistic update.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                {items.length === 0 ? (
                  <div className="rounded-[24px] border border-dashed border-border bg-muted/40 px-5 py-10 text-center">
                    <p className="font-semibold text-slate-900">Cart masih kosong</p>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Tambahkan produk dari katalog untuk mulai simulasi operasi cart.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item) => {
                      const updating = isUpdating(item.id);
                      const removing = isRemoving(item.id);

                      return (
                        <div
                          key={item.id}
                          className="rounded-[24px] border border-border/70 bg-background/80 p-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-semibold text-slate-900">{item.name}</p>
                              <p className="mt-1 text-sm text-slate-500">{item.category}</p>
                            </div>
                            <p className="text-sm font-semibold text-slate-900">
                              {formatCurrency(item.price)}
                            </p>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-2 rounded-full border border-border bg-white p-1">
                              <Button
                                size="icon"
                                variant="ghost"
                                className="rounded-full"
                                onClick={() => void updateQuantity(item.id, item.quantity - 1)}
                                disabled={updating || item.quantity <= 1}
                                aria-label={`Kurangi quantity ${item.name}`}
                              >
                                <Minus />
                              </Button>
                              <div className="min-w-14 text-center text-sm font-semibold">
                                {updating ? "..." : item.quantity}
                              </div>
                              <Button
                                size="icon"
                                variant="ghost"
                                className="rounded-full"
                                onClick={() => void updateQuantity(item.id, item.quantity + 1)}
                                disabled={updating || item.quantity >= item.stock}
                                aria-label={`Tambah quantity ${item.name}`}
                              >
                                <Plus />
                              </Button>
                            </div>

                            <div className="flex items-center gap-2">
                              {updating && (
                                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
                                  <LoaderCircle className="size-3.5 animate-spin" />
                                  Syncing
                                </span>
                              )}
                              <Button
                                variant="outline"
                                className="rounded-full"
                                onClick={() => void removeFromCart(item.id)}
                                disabled={removing}
                              >
                                {removing ? (
                                  <>
                                    <LoaderCircle className="animate-spin" />
                                    Removing...
                                  </>
                                ) : (
                                  <>
                                    <Trash2 />
                                    Remove
                                  </>
                                )}
                              </Button>
                            </div>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-dashed border-border/70 pt-4 text-sm">
                            <span className="text-slate-500">Subtotal item</span>
                            <span className="font-semibold text-slate-900">
                              {formatCurrency(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      );
                    })}

                    <div className="rounded-[24px] bg-slate-950 p-5 text-white">
                      <div className="flex items-center justify-between text-sm text-slate-300">
                        <span>Total produk</span>
                        <span>{totalItems} item</span>
                      </div>
                      <div className="mt-3 flex items-end justify-between gap-4">
                        <div>
                          <p className="text-sm text-slate-300">Grand total</p>
                          <p className="text-3xl font-bold">
                            {formatCurrency(subtotal)}
                          </p>
                        </div>
                        <Badge className="bg-white/10 text-orange-200">Optimistic UI</Badge>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default App;
