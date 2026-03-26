import React, { useEffect, useMemo, useState } from "react";
import { adminApi } from "../../lib/adminApi";

const emptyPortfolio = {
  title: "",
  category: "Web Development",
  description: "",
  outcome: "",
  image: "",
  tech: "",
};

const emptyProduct = {
  title: "",
  description: "",
  problem: "",
  solution: "",
  monetization: "",
  price: "",
  tech: "",
  popular: false,
};

function toTechArray(value) {
  if (Array.isArray(value)) return value;
  return String(value || "")
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
}

export default function Dashboard() {
  const [tab, setTab] = useState("portfolio");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [portfolioItems, setPortfolioItems] = useState([]);
  const [products, setProducts] = useState([]);
  const [contacts, setContacts] = useState([]);

  const [editingPortfolioId, setEditingPortfolioId] = useState(null);
  const [editingProductId, setEditingProductId] = useState(null);

  const [portfolioForm, setPortfolioForm] = useState(emptyPortfolio);
  const [productForm, setProductForm] = useState(emptyProduct);

  const pageTitle = useMemo(() => {
    if (tab === "portfolio") return "Portfolio Manager";
    if (tab === "products") return "Products Manager";
    return "Contacts";
  }, [tab]);

  const loadAll = async () => {
    setLoading(true);
    setError("");
    try {
      const [portfolioData, productsData, contactsData] = await Promise.all([
        adminApi.getPortfolio(),
        adminApi.getProducts(),
        adminApi.getContacts(),
      ]);
      setPortfolioItems(portfolioData);
      setProducts(productsData);
      setContacts(contactsData);
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to load admin data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const logout = () => {
    adminApi.logout();
    window.location.href = "/admin/login";
  };

  const submitPortfolio = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      ...portfolioForm,
      tech: toTechArray(portfolioForm.tech),
    };

    try {
      if (editingPortfolioId) {
        await adminApi.updatePortfolio(editingPortfolioId, payload);
      } else {
        await adminApi.createPortfolio(payload);
      }
      setPortfolioForm(emptyPortfolio);
      setEditingPortfolioId(null);
      await loadAll();
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to save portfolio item");
    } finally {
      setSaving(false);
    }
  };

  const submitProduct = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      ...productForm,
      price: Number(productForm.price || 0),
      tech: toTechArray(productForm.tech),
    };

    try {
      if (editingProductId) {
        await adminApi.updateProduct(editingProductId, payload);
      } else {
        await adminApi.createProduct(payload);
      }
      setProductForm(emptyProduct);
      setEditingProductId(null);
      await loadAll();
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to save product");
    } finally {
      setSaving(false);
    }
  };

  const editPortfolio = (item) => {
    setTab("portfolio");
    setEditingPortfolioId(item.id);
    setPortfolioForm({
      title: item.title || "",
      category: item.category || "Web Development",
      description: item.description || "",
      outcome: item.outcome || "",
      image: item.image || "",
      tech: Array.isArray(item.tech) ? item.tech.join(", ") : "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const editProduct = (item) => {
    setTab("products");
    setEditingProductId(item.id);
    setProductForm({
      title: item.title || "",
      description: item.description || "",
      problem: item.problem || "",
      solution: item.solution || "",
      monetization: item.monetization || "",
      price: item.price ?? "",
      tech: Array.isArray(item.tech) ? item.tech.join(", ") : "",
      popular: !!item.popular,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const removePortfolio = async (id) => {
    if (!window.confirm("Delete this portfolio item?")) return;
    try {
      await adminApi.deletePortfolio(id);
      await loadAll();
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to delete portfolio item");
    }
  };

  const removeProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await adminApi.deleteProduct(id);
      await loadAll();
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to delete product");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading admin dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">{pageTitle}</h1>
            <p className="text-white/60 mt-2">
              Manage portfolio items, products, and contact messages.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setTab("portfolio")}
              className={`rounded-xl px-4 py-2 ${tab === "portfolio" ? "bg-indigo-600" : "bg-white/10"}`}
            >
              Portfolio
            </button>
            <button
              onClick={() => setTab("products")}
              className={`rounded-xl px-4 py-2 ${tab === "products" ? "bg-indigo-600" : "bg-white/10"}`}
            >
              Products
            </button>
            <button
              onClick={() => setTab("contacts")}
              className={`rounded-xl px-4 py-2 ${tab === "contacts" ? "bg-indigo-600" : "bg-white/10"}`}
            >
              Contacts
            </button>
            <button
              onClick={logout}
              className="rounded-xl px-4 py-2 bg-red-500/20 border border-red-500/30"
            >
              Logout
            </button>
          </div>
        </div>

        {error ? (
          <div className="mb-6 rounded-xl bg-red-500/15 border border-red-500/30 px-4 py-3">
            {error}
          </div>
        ) : null}

        {tab === "portfolio" && (
          <div className="grid lg:grid-cols-2 gap-8">
            <form
              onSubmit={submitPortfolio}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-4"
            >
              <h2 className="text-2xl font-semibold">
                {editingPortfolioId ? "Edit Portfolio Item" : "Add Portfolio Item"}
              </h2>

              <input
                className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3"
                placeholder="Title"
                value={portfolioForm.title}
                onChange={(e) => setPortfolioForm((p) => ({ ...p, title: e.target.value }))}
              />

              <select
                className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3"
                value={portfolioForm.category}
                onChange={(e) => setPortfolioForm((p) => ({ ...p, category: e.target.value }))}
              >
                <option value="Web Development">Web Development</option>
                <option value="App Development">App Development</option>
                <option value="Telegram Bot">Telegram Bot</option>
              </select>

              <textarea
                className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 min-h-[100px]"
                placeholder="Description"
                value={portfolioForm.description}
                onChange={(e) => setPortfolioForm((p) => ({ ...p, description: e.target.value }))}
              />

              <textarea
                className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 min-h-[90px]"
                placeholder="Outcome"
                value={portfolioForm.outcome}
                onChange={(e) => setPortfolioForm((p) => ({ ...p, outcome: e.target.value }))}
              />

              <input
                className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3"
                placeholder='Image path, e.g. /images/site1.png'
                value={portfolioForm.image}
                onChange={(e) => setPortfolioForm((p) => ({ ...p, image: e.target.value }))}
              />

              <input
                className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3"
                placeholder="Tech stack, comma separated"
                value={portfolioForm.tech}
                onChange={(e) => setPortfolioForm((p) => ({ ...p, tech: e.target.value }))}
              />

              <div className="flex gap-2">
                <button
                  disabled={saving}
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold disabled:opacity-60"
                >
                  {saving ? "Saving..." : editingPortfolioId ? "Update" : "Create"}
                </button>

                {editingPortfolioId ? (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingPortfolioId(null);
                      setPortfolioForm(emptyPortfolio);
                    }}
                    className="rounded-xl bg-white/10 px-5 py-3"
                  >
                    Cancel
                  </button>
                ) : null}
              </div>
            </form>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-2xl font-semibold mb-4">Portfolio Items</h2>
              <div className="space-y-4 max-h-[70vh] overflow-auto pr-1">
                {portfolioItems.map((item) => (
                  <div key={item.id} className="rounded-xl border border-white/10 p-4 bg-black/20">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-sm text-indigo-300 mb-1">{item.category}</div>
                        <h3 className="font-semibold text-lg">{item.title}</h3>
                        <p className="text-white/70 text-sm mt-2">{item.description}</p>
                        <p className="text-white/50 text-sm mt-2">{item.image}</p>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {(item.tech || []).map((t) => (
                            <span
                              key={t}
                              className="text-xs rounded-full bg-white/10 px-3 py-1"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 shrink-0">
                        <button
                          onClick={() => editPortfolio(item)}
                          className="rounded-lg bg-white/10 px-3 py-2 text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => removePortfolio(item.id)}
                          className="rounded-lg bg-red-500/20 border border-red-500/30 px-3 py-2 text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {!portfolioItems.length && (
                  <div className="text-white/50">No portfolio items yet.</div>
                )}
              </div>
            </div>
          </div>
        )}

        {tab === "products" && (
          <div className="grid lg:grid-cols-2 gap-8">
            <form
              onSubmit={submitProduct}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-4"
            >
              <h2 className="text-2xl font-semibold">
                {editingProductId ? "Edit Product" : "Add Product"}
              </h2>

              <input
                className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3"
                placeholder="Title"
                value={productForm.title}
                onChange={(e) => setProductForm((p) => ({ ...p, title: e.target.value }))}
              />

              <textarea
                className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 min-h-[90px]"
                placeholder="Description"
                value={productForm.description}
                onChange={(e) => setProductForm((p) => ({ ...p, description: e.target.value }))}
              />

              <textarea
                className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 min-h-[90px]"
                placeholder="Problem"
                value={productForm.problem}
                onChange={(e) => setProductForm((p) => ({ ...p, problem: e.target.value }))}
              />

              <textarea
                className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 min-h-[90px]"
                placeholder="Solution"
                value={productForm.solution}
                onChange={(e) => setProductForm((p) => ({ ...p, solution: e.target.value }))}
              />

              <textarea
                className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3 min-h-[90px]"
                placeholder="Monetization"
                value={productForm.monetization}
                onChange={(e) => setProductForm((p) => ({ ...p, monetization: e.target.value }))}
              />

              <input
                type="number"
                className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3"
                placeholder="Price"
                value={productForm.price}
                onChange={(e) => setProductForm((p) => ({ ...p, price: e.target.value }))}
              />

              <input
                className="w-full rounded-xl bg-white/10 border border-white/10 px-4 py-3"
                placeholder="Tech stack, comma separated"
                value={productForm.tech}
                onChange={(e) => setProductForm((p) => ({ ...p, tech: e.target.value }))}
              />

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={productForm.popular}
                  onChange={(e) => setProductForm((p) => ({ ...p, popular: e.target.checked }))}
                />
                <span>Popular</span>
              </label>

              <div className="flex gap-2">
                <button
                  disabled={saving}
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold disabled:opacity-60"
                >
                  {saving ? "Saving..." : editingProductId ? "Update" : "Create"}
                </button>

                {editingProductId ? (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProductId(null);
                      setProductForm(emptyProduct);
                    }}
                    className="rounded-xl bg-white/10 px-5 py-3"
                  >
                    Cancel
                  </button>
                ) : null}
              </div>
            </form>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-2xl font-semibold mb-4">Products</h2>
              <div className="space-y-4 max-h-[70vh] overflow-auto pr-1">
                {products.map((item) => (
                  <div key={item.id} className="rounded-xl border border-white/10 p-4 bg-black/20">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-lg">{item.title}</h3>
                        <p className="text-white/70 text-sm mt-2">{item.description}</p>
                        <p className="text-indigo-300 mt-2">${item.price}</p>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {(item.tech || []).map((t) => (
                            <span
                              key={t}
                              className="text-xs rounded-full bg-white/10 px-3 py-1"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 shrink-0">
                        <button
                          onClick={() => editProduct(item)}
                          className="rounded-lg bg-white/10 px-3 py-2 text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => removeProduct(item.id)}
                          className="rounded-lg bg-red-500/20 border border-red-500/30 px-3 py-2 text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {!products.length && <div className="text-white/50">No products yet.</div>}
              </div>
            </div>
          </div>
        )}

        {tab === "contacts" && (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-semibold mb-4">Contact Messages</h2>
            <div className="space-y-4">
              {contacts.map((item) => (
                <div key={item.id} className="rounded-xl border border-white/10 p-4 bg-black/20">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div>
                      <h3 className="font-semibold">{item.subject}</h3>
                      <p className="text-white/70 text-sm mt-1">
                        {item.name} · {item.email}
                      </p>
                      <p className="text-white/80 mt-3 whitespace-pre-wrap">{item.message}</p>
                    </div>
                    <span className="text-xs rounded-full bg-white/10 px-3 py-1 h-fit">
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
              {!contacts.length && <div className="text-white/50">No contact messages yet.</div>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}