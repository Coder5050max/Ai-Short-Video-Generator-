'use client'
import React, { useEffect, useState } from 'react';
import { useAuthContext } from '@/app/provider';

const creditOptions = [
  { amount: 10, price: 1 },
  { amount: 50, price: 5 },
  { amount: 100, price: 9 },
  { amount: 200, price: 15 },
  { amount: 500, price: 30 },
];

export default function BillingPage() {
  const { user } = useAuthContext() || {};
  const [totalCredits, setTotalCredits] = useState(user?.credits ?? 75);
  const [loading, setLoading] = useState(false);

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  const handleBuyNow = async (amount, credits) => {
    setLoading(true);
    try {
      // Call backend to create order
      const res = await fetch('/api/razorpay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount }), // amount in INR
      });
      const data = await res.json();
      if (!data.orderId) {
        alert('Failed to create order');
        setLoading(false);
        return;
      }
      // Open Razorpay checkout
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: data.currency,
        name: 'AI Short Video Generator',
        description: `${credits} Credits`,
        order_id: data.orderId,
        handler: async function (response) {
          // After payment, verify and update credits
          try {
            const verifyRes = await fetch('/api/razorpay/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
                credits,
                userId: user?._id,
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              alert('Payment successful! Credits added.');
              setTotalCredits(verifyData.newCredits);
            } else {
              alert('Payment verification failed.');
            }
          } catch (err) {
            alert('Verification error: ' + err.message);
          }
        },
        prefill: {},
        theme: { color: '#3399cc' },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      alert('Error: ' + err.message);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto mt-12 p-8 bg-black rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold text-white mb-6">Credits</h2>
      <div className="bg-zinc-900 rounded-xl p-6 mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-zinc-300 text-lg">Total Credits Left</span>
          <span className="text-2xl font-bold text-white">{totalCredits} Credits</span>
        </div>
        <div className="text-zinc-400 text-xs">1 Credit = 1 Video</div>
      </div>
      <div className="text-zinc-400 text-xs mb-6">
        When your credit balance reaches $0, your Video generation will stop working. Add Credits balance topped up.
      </div>
      <h3 className="text-xl font-semibold text-white mb-4">Buy More Credits</h3>
      <div className="space-y-4">
        {creditOptions.map((opt) => (
          <div key={opt.amount} className="flex items-center justify-between bg-zinc-800 rounded-lg px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="inline-block bg-zinc-700 text-white px-2 py-1 rounded text-sm font-semibold">{opt.amount} Credits</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-white font-bold">{opt.price} $</span>
              <button
                className="bg-white text-black font-semibold px-4 py-1 rounded hover:bg-zinc-200 transition disabled:opacity-60"
                onClick={() => handleBuyNow(opt.price, opt.amount)}
                disabled={loading}
              >
                {loading ? 'Processing...' : 'Buy Now'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 