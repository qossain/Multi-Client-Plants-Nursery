export type CartItem = { id:string; name:string; image:string; href:string; detail:string; price:number|null; maxPrice:number|null; estimated:boolean; quantity:number };
export const CART_KEY = 'abdul-rehman-cart-v1';
export const CART_RETURN_KEY = 'abdul-rehman-cart-return-v1';
export function readCart(): CartItem[] { try { const value = JSON.parse(localStorage.getItem(CART_KEY) || '[]'); return Array.isArray(value) ? value.filter((i:CartItem) => i && typeof i.id === 'string' && typeof i.name === 'string' && Number.isInteger(i.quantity) && i.quantity > 0 && i.quantity <= 99) : []; } catch { return []; } }
export function saveCart(items:CartItem[]) { localStorage.setItem(CART_KEY, JSON.stringify(items)); window.dispatchEvent(new Event('nursery-cart-change')); }
export function addToCart(item:CartItem) { const items = readCart(); const found = items.find(i => i.id === item.id && i.detail === item.detail && i.price === item.price && i.image === item.image); if (found) found.quantity = Math.min(99, found.quantity + item.quantity); else items.push(item); saveCart(items); try { if (!/^\/cart\/?$/.test(window.location.pathname)) sessionStorage.setItem(CART_RETURN_KEY, window.location.pathname + window.location.search + window.location.hash); } catch {} }
export const money = (n:number) => `Rs ${new Intl.NumberFormat('en-PK').format(n)}`;
