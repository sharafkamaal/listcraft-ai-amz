"use client";

import { useState } from "react";

const CATEGORIES = [
  "Electronics", "Home & Kitchen", "Sports & Outdoors", "Beauty & Personal Care",
  "Clothing & Accessories", "Toys & Games", "Health & Household", "Automotive",
  "Tools & Home Improvement", "Books", "Pet Supplies", "Office Products", "Other",
];

export default function ListingForm({ onResult, isLoading, setIsLoading, isSignedIn, onSignInRequired }) {
  const [form, setForm] = useState({
    productName: "",
    category: "",
    keyFeatures: "",
    targetAudience: "",
    brand: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isSignedIn) { onSignInRequired(); return; }
    setIsLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        onResult({ error: data.error, upgradeRequired: data.upgradeRequired });
      } else {
        onResult({ output: data.output, id: data.id });
      }
    } catch {
      onResult({ error: "Network error. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Product Name */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Product Name <span className="text-orange-500">*</span>
        </label>
        <input
          name="productName"
          value={form.productName}
          onChange={handleChange}
          placeholder="e.g. Stainless Steel Water Bottle 32oz"
          required
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 shadow-sm focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition"
        />
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Category <span className="text-orange-500">*</span>
        </label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          required
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 shadow-sm focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition appearance-none"
        >
          <option value="" disabled>Select a category…</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Key Features */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Key Features <span className="text-orange-500">*</span>
        </label>
        <textarea
          name="keyFeatures"
          value={form.keyFeatures}
          onChange={handleChange}
          placeholder="e.g. Double-wall insulation, BPA-free, keeps drinks cold 24h, leak-proof lid, wide mouth opening"
          required
          rows={3}
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 shadow-sm focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition resize-none"
        />
        <p className="mt-1 text-xs text-gray-400">Separate features with commas</p>
      </div>

      {/* Optional fields in a 2-col grid */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Brand <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <input
            name="brand"
            value={form.brand}
            onChange={handleChange}
            placeholder="e.g. HydroFlask"
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 shadow-sm focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Target Audience <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <input
            name="targetAudience"
            value={form.targetAudience}
            onChange={handleChange}
            placeholder="e.g. Hikers, gym-goers"
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 shadow-sm focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-4 text-white font-bold text-lg shadow-lg hover:from-orange-600 hover:to-amber-600 active:scale-95 transition disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Generating Listing…
          </>
        ) : (
          <>
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Generate Amazon Listing
          </>
        )}
      </button>
    </form>
  );
}
