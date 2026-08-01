import React, { useState, useEffect } from 'react';
import { Utensils, Clock, ShoppingBag, Star, Plus, Minus, Trash2, CheckCircle2, QrCode } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, Chip } from '../../components/ui/Badge';
import { SearchInput } from '../../components/ui/Input';
import { Modal } from '../../components/feedback/Modal';
import { canteenService } from '../../services/canteenService';
import { canteenMockData } from '../../mockData/canteenData';
import { useToast } from '../../components/feedback/Toast';

export const CanteenPage = () => {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [items, setItems] = useState([]);
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('bifrost_canteen_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [activeReceipt, setActiveReceipt] = useState(null);

  const { addToast } = useToast();

  useEffect(() => {
    canteenService.getMenu(category, search).then(setItems);
  }, [category, search]);

  useEffect(() => {
    localStorage.setItem('bifrost_canteen_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
    addToast(`Added ${item.name} to cart.`, 'success');
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.id === id) {
            const newQty = i.qty + delta;
            return newQty > 0 ? { ...i, qty: newQty } : null;
          }
          return i;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  const handleCheckout = () => {
    if (cart.length === 0) {
      addToast('Your canteen cart is empty.', 'error');
      return;
    }
    setIsCartOpen(false);
    setIsPaymentOpen(true);
  };

  const handleConfirmPayment = () => {
    const receipt = {
      orderId: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      items: [...cart],
      totalAmount: total,
      counter: canteenMockData.liveQueue.pickupCounter,
      estimatedTime: '8 mins',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setActiveReceipt(receipt);
    setCart([]);
    localStorage.removeItem('bifrost_canteen_cart');
    setIsPaymentOpen(false);
    addToast(`Payment successful! Order #${receipt.orderId} placed.`, 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Utensils className="w-6 h-6 text-amber-400" /> Smart Canteen Pre-Order & Cart
          </h1>
          <p className="text-xs text-gray-400 mt-1">Browse menus, add items to cart, and checkout with simulated UPI payments</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-gray-900 border border-white/10 px-3 py-2 rounded-2xl text-xs">
            <Clock className="w-4 h-4 text-amber-400" />
            <span>Wait: <strong className="text-white">~{canteenMockData.liveQueue.avgWaitMinutes}m</strong></span>
          </div>

          <Button icon={ShoppingBag} onClick={() => setIsCartOpen(true)} className="relative">
            Cart ({cart.reduce((sum, i) => sum + i.qty, 0)})
            {cart.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-amber-500 text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                {cart.reduce((sum, i) => sum + i.qty, 0)}
              </span>
            )}
          </Button>
        </div>
      </Card>

      {/* Active Order Receipt Banner (if recently ordered) */}
      {activeReceipt && (
        <Card className="border-emerald-500/40 bg-emerald-950/20 space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <h4 className="text-sm font-bold text-white">Active Order Confirmation #{activeReceipt.orderId}</h4>
            </div>
            <Badge variant="emerald">Paid & Preparing</Badge>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div>
              <p className="text-gray-300">Pickup Counter: <strong className="text-white">{activeReceipt.counter}</strong></p>
              <p className="text-gray-400 mt-0.5">Estimated Prep Time: <strong className="text-amber-400">~{activeReceipt.estimatedTime}</strong></p>
              <div className="flex flex-wrap gap-2 mt-2">
                {activeReceipt.items.map((i) => (
                  <span key={i.id} className="px-2 py-0.5 rounded bg-black/40 border border-white/10 text-[10px] text-gray-300">
                    {i.qty}x {i.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-2 bg-white rounded-xl text-black font-mono font-bold text-[10px] text-center shrink-0">
              <QrCode className="w-10 h-10 mx-auto" />
              <span>{activeReceipt.orderId}</span>
            </div>
          </div>
        </Card>
      )}

      {/* Category Filter Toolbar */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
        <SearchInput
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onClear={() => setSearch('')}
          placeholder="Search food items..."
          className="max-w-md"
        />
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          {canteenMockData.categories.map((cat) => (
            <Chip key={cat} label={cat} active={category === cat} onClick={() => setCategory(cat)} />
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <Card key={item.id} className="flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${item.isVeg ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
                  ● {item.isVeg ? 'VEG' : 'NON-VEG'}
                </span>
                <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" /> {item.rating}
                </span>
              </div>

              <h3 className="text-base font-bold text-white">{item.name}</h3>
              <p className="text-xs text-gray-400 mt-1">Prep Time: ~{item.prepTime}</p>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-3">
              <span className="text-lg font-extrabold text-white font-mono">₹{item.price}</span>
              <Button size="sm" icon={Plus} onClick={() => addToCart(item)}>
                Add to Cart
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Shopping Cart Modal */}
      <Modal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        title="Smart Canteen Shopping Cart"
        footer={
          <Button onClick={handleCheckout} disabled={cart.length === 0} fullWidth>
            Proceed to Payment (₹{total})
          </Button>
        }
      >
        <div className="space-y-4 text-xs">
          {cart.length === 0 ? (
            <p className="text-gray-400 text-center py-6">Your shopping cart is empty.</p>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-900 border border-white/10">
                  <div>
                    <h4 className="text-xs font-bold text-white">{item.name}</h4>
                    <span className="text-gray-400 font-mono">₹{item.price} x {item.qty} = ₹{item.price * item.qty}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQuantity(item.id, -1)} className="p-1 rounded bg-gray-800 text-gray-300 hover:text-white">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-bold text-white px-1">{item.qty}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="p-1 rounded bg-gray-800 text-gray-300 hover:text-white">
                      <Plus className="w-3 h-3" />
                    </button>
                    <button onClick={() => removeFromCart(item.id)} className="p-1 text-rose-400 hover:text-rose-300 ml-1">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              <div className="p-3 rounded-xl bg-gray-900/60 border border-white/10 space-y-1.5 pt-2">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="font-mono text-white">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>GST (5%)</span>
                  <span className="font-mono text-white">₹{tax}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white border-t border-white/10 pt-1.5">
                  <span>Total Amount</span>
                  <span className="font-mono text-amber-400">₹{total}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </Modal>

      {/* Payment Gateway Simulation Modal */}
      <Modal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        title="Simulated UPI & Card Checkout"
        footer={
          <Button onClick={handleConfirmPayment} fullWidth className="bg-emerald-600 hover:bg-emerald-500">
            Confirm & Pay ₹{total}
          </Button>
        }
      >
        <div className="space-y-4 text-xs text-center py-2">
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <h4 className="font-bold text-sm text-white">Select Payment Method</h4>
            <p className="text-gray-300 mt-1">UPI (GPay / PhonePe / Paytm) • BIFROST Campus Card • Credit/Debit</p>
          </div>
          <p className="text-gray-400">Total Payable: <strong className="text-white text-base font-mono">₹{total}</strong></p>
        </div>
      </Modal>
    </div>
  );
};

export default CanteenPage;
