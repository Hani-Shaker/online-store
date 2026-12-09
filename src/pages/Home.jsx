import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Cpu, CreditCard, Dumbbell, Gamepad2, Mail, Shirt, ShoppingBag, Sparkles, Truck, Watch } from 'lucide-react';
import { toast } from 'react-toastify';
import ProductCard from '../components/ProductCard';
import useProducts from '../hooks/useProducts';
import { isFeatured } from '../services/productService';

const categoryIcons = [Cpu, ShoppingBag, Shirt, Watch, Dumbbell, BookOpen, Gamepad2];
const steps = [
  { icon: ShoppingBag, title: 'Browse Products', text: 'Explore our wide range of premium products' },
  { icon: CreditCard, title: 'Add to Cart', text: 'Select your favorites and add them to your cart' },
  { icon: Truck, title: 'Order & Receive', text: 'Place your order and get it delivered to your doorstep' },
];
const wrap = 'mx-auto w-full max-w-[1600px] px-4 sm:px-6';

export default function Home() {
  const { products, categories, loading, error, reload } = useProducts();
  const [email, setEmail] = useState('');

  // Featured products come from the admin (featured flag); newest products are the fallback
  const featured = products.filter(isFeatured);
  const shown = (featured.length ? featured : products).slice(0, 8);

  const subscribe = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast.error('Enter a valid email address.');
    toast.success('Thanks for subscribing!');
    setEmail('');
  };

  return (
    <>
      <section className="bg-gradient-to-br from-indigo-800 via-indigo-700 to-indigo-500 text-white">
        <div className={`${wrap} flex min-h-[560px] flex-col justify-center py-16`}>
          <p className="flex items-center gap-2 font-medium text-white/90"><Sparkles size={24} /> Premium Shopping Experience</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-extrabold leading-tight sm:text-7xl">Shop the future, delivered today</h1>
          <p className="mt-6 max-w-2xl text-xl text-white/85">
            Discover premium products at unbeatable prices. Fast delivery, easy returns, and exceptional quality.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/products" className="rounded-xl bg-white px-8 py-4 text-lg font-semibold text-indigo-700 hover:bg-indigo-50">Shop Now</Link>
            <a href="#categories" className="rounded-xl border border-white/30 px-8 py-4 text-lg font-semibold hover:bg-white/10">View Categories</a>
          </div>
        </div>
      </section>

      <section id="categories" className={`${wrap} py-20`}>
        <h2 className="text-center text-4xl font-bold text-fg">Shop by Category</h2>
        <p className="mt-3 text-center text-lg text-muted">Browse our wide range of categories</p>
        {loading ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-[230px] animate-pulse rounded-2xl bg-surface-2" />)}
          </div>
        ) : categories.length === 0 ? (
          <p className="mt-12 text-center text-muted">No categories yet.</p>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c, i) => {
              const Icon = categoryIcons[i % categoryIcons.length];
              return (
                <Link key={c.key} to={`/products?category=${encodeURIComponent(c.key)}`}
                  className="rounded-2xl border border-line bg-surface p-8 text-center transition hover:-translate-y-1 hover:border-accent hover:shadow-lg">
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-accent/10 text-accent"><Icon size={30} /></span>
                  <h3 className="mt-5 text-xl font-semibold text-fg">{c.label}</h3>
                  <p className="mt-1 text-muted">{c.count} {c.count === 1 ? 'product' : 'products'}</p>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section className={`${wrap} pb-20`}>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-4xl font-bold text-fg">Featured Products</h2>
            <p className="mt-2 text-lg text-muted">Handpicked just for you</p>
          </div>
          <Link to="/products" className="flex items-center gap-2 font-semibold text-accent hover:underline">View All <ArrowRight size={20} /></Link>
        </div>
        {error ? (
          <div role="alert" className="mt-10 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-8 text-center text-rose-500">
            <p>{error}</p>
            <button onClick={reload} className="mt-3 font-semibold underline">Try again</button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-[430px] animate-pulse rounded-2xl bg-surface-2" />)
              : shown.map((p) => <ProductCard key={p._id || p.id} product={p} />)}
          </div>
        )}
      </section>

      <section className="bg-surface-2/60 py-20">
        <div className={wrap}>
          <h2 className="text-center text-4xl font-bold text-fg">How It Works</h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }) => (
              <div key={title} className="text-center">
                <span className="mx-auto grid h-24 w-24 place-items-center rounded-3xl bg-accent/10 text-accent"><Icon size={38} /></span>
                <h3 className="mt-6 text-2xl font-semibold text-fg">{title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20`}>
        <form onSubmit={subscribe} noValidate className="rounded-3xl bg-gradient-to-br from-indigo-600 to-indigo-800 px-6 py-16 text-center text-white">
          <Mail size={44} className="mx-auto" />
          <h2 className="mt-5 text-4xl font-bold">Stay Updated</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-white/85">Subscribe to our newsletter and get exclusive deals and new arrivals first.</p>
          <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email"
              className="flex-1 rounded-xl border border-white/25 bg-white/15 px-5 py-4 text-white placeholder:text-white/60 outline-none focus:border-white" />
            <button type="submit" className="rounded-xl bg-white px-8 py-4 font-semibold text-indigo-700 hover:bg-indigo-50">Subscribe</button>
          </div>
        </form>
      </section>
    </>
  );
}
