import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle, XCircle, Minus } from "lucide-react";
import { Link, useSearch } from "wouter";
import {
  COMPARE_CATEGORIES,
  LAPTOP_SPECS_ORDER,
  TABLET_SPECS_ORDER,
  PRINTER_SPECS_ORDER,
  type CompareProduct,
} from "@/lib/kb/devices";
import { COMPARE_PATH, KB_PATH } from "@/lib/kb";
import { usePageMeta } from "@/lib/page-meta";

// ── Helper: extract first number from string ─────────────────────────────────

function extractNum(val: string): number | null {
  const m = val.replace(/,/g, "").match(/[\d.]+/);
  return m ? parseFloat(m[0]) : null;
}

function compareVals(
  a: string,
  b: string,
  betterIs: "lower" | "higher" | "none"
): "left" | "right" | "tie" | "na" {
  if (betterIs === "none") return "na";
  const na = extractNum(a);
  const nb = extractNum(b);
  if (na === null || nb === null) return "na";
  if (na === nb) return "tie";
  if (betterIs === "lower") return na < nb ? "left" : "right";
  return na > nb ? "left" : "right";
}

function ProductCard({
  product,
  selected,
  onSelect,
  disabled,
}: {
  product: CompareProduct;
  selected: boolean;
  onSelect: () => void;
  disabled: boolean;
}) {
  return (
    <button
      onClick={onSelect}
      disabled={disabled && !selected}
      className={`w-full text-left border-2 rounded-xl p-3 transition-all ${
        selected
          ? "border-green-500 bg-green-50 shadow-md shadow-green-100"
          : disabled
          ? "border-gray-100 bg-gray-50 opacity-40 cursor-not-allowed"
          : "border-gray-200 bg-white hover:border-green-300 hover:shadow-sm"
      }`}
    >
      {selected && <CheckCircle size={18} className="float-right text-green-600" aria-label="Selected" />}
      <p className="text-xs text-gray-400 font-medium">{product.brand}</p>
      <p className="text-sm font-bold text-gray-800 leading-tight">{product.name}</p>
      <p className="text-xs text-gray-500 mt-0.5">{product.tagline}</p>
      <p className="text-sm font-bold text-green-600 mt-1">{product.price}</p>
    </button>
  );
}

function ComparisonTable({
  left,
  right,
  specsOrder,
}: {
  left: CompareProduct;
  right: CompareProduct;
  specsOrder: string[];
}) {
  const leftMap = Object.fromEntries(left.specs.map((s) => [s.key, s]));
  const rightMap = Object.fromEntries(right.specs.map((s) => [s.key, s]));

  return (
    <div className="mt-6 space-y-4">
      {/* Header */}
      <div className="grid grid-cols-[1fr_120px_1fr] gap-2 items-end">
        <div className="text-center">
          <p className="text-xs text-gray-400">{left.brand}</p>
          <p className="text-sm font-bold text-gray-800">{left.name}</p>
          <p className="text-sm font-bold text-green-600">{left.price}</p>
        </div>
        <div className="text-center pb-2">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">vs</span>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-400">{right.brand}</p>
          <p className="text-sm font-bold text-gray-800">{right.name}</p>
          <p className="text-sm font-bold text-green-600">{right.price}</p>
        </div>
      </div>

      {/* Spec rows */}
      <div className="border border-gray-200 rounded-xl overflow-hidden">
        {specsOrder.map((key, i) => {
          const ls = leftMap[key];
          const rs = rightMap[key];
          if (!ls && !rs) return null;
          const winner = ls && rs && ls.betterIs
            ? compareVals(ls.value, rs.value, ls.betterIs)
            : "na";

          return (
            <div
              key={key}
              className={`grid grid-cols-[1fr_100px_1fr] gap-0 ${i % 2 === 0 ? "bg-white" : "bg-gray-50/60"}`}
            >
              <div
                className={`px-3 py-2.5 text-xs text-right leading-snug ${
                  winner === "left"
                    ? "font-semibold text-green-700 bg-green-50/60"
                    : "text-gray-600"
                }`}
              >
                {ls?.value ?? "—"}
              </div>
              <div className="px-2 py-2.5 text-center text-xs text-gray-400 font-medium border-x border-gray-100">
                {ls?.label ?? rs?.label}
              </div>
              <div
                className={`px-3 py-2.5 text-xs leading-snug ${
                  winner === "right"
                    ? "font-semibold text-green-700 bg-green-50/60"
                    : "text-gray-600"
                }`}
              >
                {rs?.value ?? "—"}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pros / cons */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        {[
          { product: left, side: "left" },
          { product: right, side: "right" },
        ].map(({ product }) => (
          <div key={product.id} className="space-y-2">
            <p className="text-xs font-bold text-gray-700 uppercase tracking-wider">{product.name}</p>
            <div>
              <p className="text-xs font-semibold text-green-700 mb-1">Pros</p>
              <ul className="space-y-0.5">
                {product.pros.map((p, i) => (
                  <li key={i} className="flex gap-1.5 text-xs text-gray-600">
                    <CheckCircle size={11} className="text-green-500 shrink-0 mt-0.5" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-red-600 mb-1">Cons</p>
              <ul className="space-y-0.5">
                {product.cons.map((c, i) => (
                  <li key={i} className="flex gap-1.5 text-xs text-gray-600">
                    <XCircle size={11} className="text-red-400 shrink-0 mt-0.5" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-green-50 border border-green-100 rounded-lg p-2">
              <p className="text-xs text-green-700">
                <span className="font-semibold">Best for:</span> {product.bestFor}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CompareDevices() {
  usePageMeta({
    title: "Compare laptops, tablets, and printers",
    description: "Pick any two laptops, tablets, or printers and see their specs, pros, and cons side by side.",
    path: COMPARE_PATH,
  });
  const [activeCategoryId, setActiveCategoryId] = useState("laptops");
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);

  const activeCategory = COMPARE_CATEGORIES.find((c) => c.id === activeCategoryId)!;
  const specsOrder =
    activeCategoryId === "laptops"
      ? LAPTOP_SPECS_ORDER
      : activeCategoryId === "tablets"
      ? TABLET_SPECS_ORDER
      : PRINTER_SPECS_ORDER;

  const leftProduct = activeCategory.products.find((p) => p.id === selectedLeft) ?? null;
  const rightProduct = activeCategory.products.find((p) => p.id === selectedRight) ?? null;

  const handleCategoryChange = (id: string) => {
    setActiveCategoryId(id);
    setSelectedLeft(null);
    setSelectedRight(null);
  };

  const handleProductSelect = (id: string) => {
    if (selectedLeft === id) {
      setSelectedLeft(null);
    } else if (selectedRight === id) {
      setSelectedRight(null);
    } else if (!selectedLeft) {
      setSelectedLeft(id);
    } else if (!selectedRight) {
      setSelectedRight(id);
    } else {
      // Replace left
      setSelectedLeft(id);
    }
  };

  // Search results link straight to a category: /knowledge-base/compare?type=printers
  const type = new URLSearchParams(useSearch()).get("type");
  useEffect(() => {
    if (type && COMPARE_CATEGORIES.some((c) => c.id === type)) handleCategoryChange(type);
  }, [type]);

  return (
    <div className="kb-compare bg-white text-black max-w-6xl mx-auto px-6 pt-10 md:pt-14 pb-20">
      <nav aria-label="Breadcrumb" className="kb-crumbs">
        <Link href={KB_PATH}>Help &amp; Answers</Link> / Compare devices
      </nav>
      <h1 className="text-3xl md:text-5xl mt-3 mb-4">Compare devices</h1>
      <p className="text-lg mb-8 max-w-2xl" style={{ color: "#444" }}>
        Pick two and see them side by side. Models and prices are from 2025, so ask us for today's price before you buy.
      </p>
      <section>

        {/* Category tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {COMPARE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeCategoryId === cat.id
                  ? "bg-green-400 text-black shadow"
                  : "bg-white border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-800"
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>

        <p className="text-xs text-gray-400 mb-4">
          {activeCategory.description} — Select two to compare.
        </p>

        {/* Product grid */}
        <div className={`grid gap-3 ${activeCategory.products.length <= 3 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"}`}>
          {activeCategory.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              selected={selectedLeft === product.id || selectedRight === product.id}
              onSelect={() => handleProductSelect(product.id)}
              disabled={
                selectedLeft !== null &&
                selectedRight !== null &&
                selectedLeft !== product.id &&
                selectedRight !== product.id
              }
            />
          ))}
        </div>

        {/* Selection status */}
        <div className="mt-4 flex items-center gap-3">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${selectedLeft ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-400"}`}>
            {selectedLeft ? <CheckCircle size={12} /> : <Minus size={12} />}
            {selectedLeft ? leftProduct?.name : "Select first product"}
          </div>
          <span className="text-gray-300 font-bold">vs</span>
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${selectedRight ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-400"}`}>
            {selectedRight ? <CheckCircle size={12} /> : <Minus size={12} />}
            {selectedRight ? rightProduct?.name : "Select second product"}
          </div>
          {(selectedLeft || selectedRight) && (
            <button
              onClick={() => { setSelectedLeft(null); setSelectedRight(null); }}
              className="ml-auto text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
              Clear
            </button>
          )}
        </div>

        {/* Comparison result */}
        <AnimatePresence>
          {leftProduct && rightProduct && (
            <motion.div
              key={`${leftProduct.id}-${rightProduct.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white border border-gray-200 rounded-2xl p-5 mt-4 shadow-sm"
            >
              <p className="text-xs font-bold text-green-600 uppercase tracking-wider mb-1">Comparison</p>
              <ComparisonTable
                left={leftProduct}
                right={rightProduct}
                specsOrder={specsOrder}
              />
              <div className="mt-4 pt-4 border-t border-gray-100 flex gap-3">
                <Link href="/book">
                  <button className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg text-xs transition-colors inline-flex items-center gap-1.5">
                    Get Advice on Which to Buy
                    <ArrowRight size={13} />
                  </button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
