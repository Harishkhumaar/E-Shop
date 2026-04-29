import { products } from '../data/products.js';

const wait = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms));
const read = (key, fallback) => JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

const seedUser = {
  id: 'u-demo',
  name: 'Demo Shopper',
  email: 'demo@eshop.dev',
  password: 'password123',
};

function users() {
  const stored = read('eshop_users', []);
  if (!stored.length) {
    write('eshop_users', [seedUser]);
    return [seedUser];
  }
  return stored;
}

export async function fetchProducts({ search = '', category = 'all', maxPrice = 500, minRating = 0, sort = 'popular' } = {}) {
  await wait();
  const term = search.trim().toLowerCase();
  let result = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(term) || product.description.toLowerCase().includes(term);
    const matchesCategory = category === 'all' || product.category === category;
    return matchesSearch && matchesCategory && product.price <= Number(maxPrice) && product.rating >= Number(minRating);
  });

  result = [...result].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'rating') return b.rating - a.rating;
    return b.popularity - a.popularity;
  });

  return result;
}

export async function fetchProduct(id) {
  await wait(300);
  const product = products.find((item) => item.id === id);
  if (!product) throw new Error('Product not found');
  return product;
}

export async function loginUser(email, password) {
  await wait();
  const found = users().find((user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password);
  if (!found) throw new Error('Invalid email or password');
  const { password: _password, ...safeUser } = found;
  return {
    user: safeUser,
    token: `mock-jwt-${safeUser.id}-${Date.now()}`,
  };
}

export async function registerUser({ name, email, password }) {
  await wait();
  const list = users();
  if (list.some((user) => user.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('Email is already registered');
  }
  const newUser = { id: crypto.randomUUID(), name, email, password };
  write('eshop_users', [...list, newUser]);
  const { password: _password, ...safeUser } = newUser;
  return {
    user: safeUser,
    token: `mock-jwt-${safeUser.id}-${Date.now()}`,
  };
}

export async function createOrder(user, items, total) {
  await wait();
  const order = {
    id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
    userId: user.id,
    createdAt: new Date().toISOString(),
    status: 'processing',
    items,
    total,
    timeline: ['processing', 'shipped', 'delivered'],
  };
  const orders = read('eshop_orders', []);
  write('eshop_orders', [order, ...orders]);
  return order;
}

export async function fetchOrders(userId) {
  await wait(350);
  return read('eshop_orders', []).filter((order) => order.userId === userId);
}
