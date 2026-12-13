import React, { useEffect, useMemo, useState } from 'react';
import { api } from './api';

const money = n => new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0}).format(n || 0);
const categories = ['Frutas','Verduras','Tubérculos','Granos','Otros'];

export default function App() {
  const [user,setUser] = useState(null), [products,setProducts] = useState([]), [orders,setOrders] = useState([]);
  const [q,setQ] = useState(''), [category,setCategory] = useState('');
  const [view,setView] = useState('catalog'), [notice,setNotice] = useState(''), [error,setError] = useState('');
  const [authMode,setAuthMode] = useState('login'), [form,setForm] = useState({});
  const [productForm,setProductForm] = useState({}), [editing,setEditing] = useState(null);
  const [selected,setSelected] = useState(null), [qty,setQty] = useState(1);

  const loadProducts = async () => { try { setProducts(await api('/products')); } catch(e){ setError(e.message); } };
  const loadOrders = async () => { if (!user) return; try { setOrders(await api('/orders/mine')); } catch(e){ setError(e.message); } };
  useEffect(() => { api('/me').then(setUser).catch(()=>localStorage.removeItem('agromarket_token')); loadProducts(); }, []);
  useEffect(() => { if(user) loadOrders(); }, [user]);
  const visible = useMemo(()=>products.filter(p=>(!category || p.category===category) && (!q || `${p.name} ${p.description}`.toLowerCase().includes(q.toLowerCase()))),[products,q,category]);

  async function submitAuth(e) {
    e.preventDefault(); setError(''); setNotice('');
    try {
      const data = await api(`/auth/${authMode}`,{method:'POST',body:JSON.stringify(form)});
      localStorage.setItem('agromarket_token',data.token); setUser(data.user); setForm({}); setView('catalog'); setNotice('¡Bienvenido a AgroMarket!');
    } catch(e){setError(e.message);}
  }
  function logout(){localStorage.removeItem('agromarket_token');setUser(null);setOrders([]);setView('catalog');setNotice('Sesión cerrada.');}
  async function submitProduct(e){
    e.preventDefault(); setError('');
    try {
      await api(editing?`/products/${editing}`:'/products',{method:editing?'PUT':'POST',body:JSON.stringify(productForm)});
      setProductForm({});setEditing(null);await loadProducts();setNotice('Producto guardado correctamente.');
    }catch(e){setError(e.message);}
  }
  async function removeProduct(id){if(!confirm('¿Eliminar este producto?'))return;try{await api(`/products/${id}`,{method:'DELETE'});await loadProducts();setNotice('Producto eliminado.');}catch(e){setError(e.message);}}
  async function createOrder(e){
    e.preventDefault();try{await api('/orders',{method:'POST',body:JSON.stringify({productId:selected.id,quantity:Number(qty)})});setSelected(null);setNotice('Pedido enviado al productor. El estado inicial es Pendiente.');await loadOrders();}catch(e){setError(e.message);}
  }
  async function updateOrder(id,status){try{await api(`/orders/${id}/status`,{method:'PATCH',body:JSON.stringify({status})});await loadOrders();await loadProducts();setNotice(`Pedido ${status.toLowerCase()}.`);}catch(e){setError(e.message);}}

  return <div className="app-shell">
    <header className="topbar"><a className="brand" onClick={()=>setView('catalog')}><span className="brand-mark">A</span><span>Agro<span>Market</span><small>Del campo a tu mesa</small></span></a>
      <nav><button className={view==='catalog'?'active':''} onClick={()=>setView('catalog')}>Catálogo</button>{user&&<button onClick={()=>setView(user.role==='producer'?'producer':'orders')}>{user.role==='producer'?'Mi panel':'Mis pedidos'}</button>}</nav>
      <div className="account">{user?<><span className="welcome">Hola, {user.name}</span><button className="outline" onClick={logout}>Salir</button></>:<><button className="outline" onClick={()=>{setAuthMode('login');setView('auth')}}>Ingresar</button><button className="primary small" onClick={()=>{setAuthMode('register');setView('auth')}}>Crear cuenta</button></>}</div>
    </header>
    <main>
      {notice&&<div className="notice">{notice}<button onClick={()=>setNotice('')}>×</button></div>}{error&&<div className="error">{error}<button onClick={()=>setError('')}>×</button></div>}
      {view==='catalog'&&<><section className="hero"><div><p className="eyebrow">COMERCIO LOCAL · CONEXIÓN DIRECTA</p><h1>Lo mejor del campo,<br/><em>más cerca de ti.</em></h1><p>Descubre productos agrícolas frescos ofrecidos por productores locales.</p><button className="primary" onClick={()=>document.getElementById('catalogo')?.scrollIntoView({behavior:'smooth'})}>Explorar productos ↓</button></div><div className="hero-art"><div className="sun"/><div className="field field1"/><div className="field field2"/><div className="field field3"/><div className="produce">🌽 🥑 🍅</div></div></section>
      <section id="catalogo" className="section"><div className="section-heading"><div><p className="eyebrow">CATÁLOGO LOCAL</p><h2>Productos destacados</h2><p>Encuentra lo que necesitas directamente con el productor.</p></div><span className="count">{visible.length} productos</span></div>
      <div className="filters"><input placeholder="Buscar productos..." value={q} onChange={e=>setQ(e.target.value)}/><select value={category} onChange={e=>setCategory(e.target.value)}><option value="">Todas las categorías</option>{categories.map(c=><option key={c}>{c}</option>)}</select></div>
      <div className="product-grid">{visible.map(p=><article className="product-card" key={p.id}><div className="product-image"><span>{({Frutas:'🍎',Verduras:'🥬',Tubérculos:'🥔',Granos:'🌾'}[p.category]||'🌱')}</span><small>{p.category}</small></div><div className="product-info"><div className="product-title"><h3>{p.name}</h3><b>{money(p.price)}<small> / {p.unit}</small></b></div><p>{p.description}</p><div className="product-bottom"><span>{p.quantity} {p.unit} disponibles</span><button onClick={()=>{setSelected(p);setQty(1)}}>Ver y pedir →</button></div></div></article>)}</div>
      {!visible.length&&<div className="empty">No encontramos productos con esos filtros.</div>}</section></>}
      {view==='auth'&&<section className="auth-card"><p className="eyebrow">BIENVENIDO A AGROMARKET</p><h2>{authMode==='login'?'Iniciar sesión':'Crear una cuenta'}</h2><p>Ingresa para comprar o publicar productos agrícolas.</p><form onSubmit={submitAuth}>{authMode==='register'&&<label>Nombre completo<input required value={form.name||''} onChange={e=>setForm({...form,name:e.target.value})}/></label>}<label>Correo electrónico<input type="email" required value={form.email||''} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Contraseña<input type="password" minLength="8" required value={form.password||''} onChange={e=>setForm({...form,password:e.target.value})}/></label>{authMode==='register'&&<label>Tipo de cuenta<select value={form.role||'buyer'} onChange={e=>setForm({...form,role:e.target.value})}><option value="buyer">Comprador</option><option value="producer">Productor</option></select></label>}<button className="primary full">{authMode==='login'?'Ingresar':'Registrarme'}</button></form><p className="switch">{authMode==='login'?'¿No tienes cuenta?':'¿Ya tienes cuenta?'} <button onClick={()=>{setAuthMode(authMode==='login'?'register':'login');setForm({})}}>{authMode==='login'?'Regístrate':'Inicia sesión'}</button></p></section>}
      {view==='producer'&&user?.role==='producer'&&<section className="section"><div className="section-heading"><div><p className="eyebrow">PANEL DEL PRODUCTOR</p><h2>Gestiona tus productos</h2><p>Publica tu cosecha y administra las solicitudes de compra.</p></div><button className="primary" onClick={()=>{setEditing(null);setProductForm({});setView('newProduct')}}>＋ Publicar producto</button></div><div className="product-grid">{products.filter(p=>p.ownerId===user.id).map(p=><article className="manage-card" key={p.id}><h3>{p.name}</h3><p>{p.category} · {p.quantity} {p.unit} · {money(p.price)}</p><span className="status">{p.status}</span><div className="actions"><button onClick={()=>{setEditing(p.id);setProductForm(p);setView('newProduct')}}>Editar</button><button className="danger-text" onClick={()=>removeProduct(p.id)}>Eliminar</button></div></article>)}</div><h2 className="subheading">Solicitudes recibidas</h2><OrderList orders={orders} producer onUpdate={updateOrder}/></section>}
      {view==='newProduct'&&user?.role==='producer'&&<section className="auth-card wide"><p className="eyebrow">INVENTARIO</p><h2>{editing?'Editar producto':'Publicar producto'}</h2><form onSubmit={submitProduct}><label>Nombre del producto<input required value={productForm.name||''} onChange={e=>setProductForm({...productForm,name:e.target.value})}/></label><label>Categoría<select required value={productForm.category||'Frutas'} onChange={e=>setProductForm({...productForm,category:e.target.value})}>{categories.map(c=><option key={c}>{c}</option>)}</select></label><div className="two-cols"><label>Precio por unidad (COP)<input type="number" min="1" required value={productForm.price||''} onChange={e=>setProductForm({...productForm,price:e.target.value})}/></label><label>Cantidad disponible<input type="number" min="1" required value={productForm.quantity||''} onChange={e=>setProductForm({...productForm,quantity:e.target.value})}/></label></div><label>Unidad de medida<select value={productForm.unit||'kg'} onChange={e=>setProductForm({...productForm,unit:e.target.value})}>{['kg','unidad','arroba','bulto','litro'].map(x=><option key={x}>{x}</option>)}</select></label><label>Descripción<textarea rows="3" value={productForm.description||''} onChange={e=>setProductForm({...productForm,description:e.target.value})}/></label><button className="primary full">Guardar producto</button><button type="button" className="text-button" onClick={()=>setView('producer')}>Cancelar</button></form></section>}
      {view==='orders'&&user?.role==='buyer'&&<section className="section"><p className="eyebrow">MI ACTIVIDAD</p><h2>Mis pedidos</h2><p>Consulta el estado de las solicitudes que has enviado.</p><OrderList orders={orders}/></section>}
    </main>
    <footer><div className="brand footer-brand"><span className="brand-mark">A</span><span>AgroMarket<small>Impulsando el campo local.</small></span></div><p>Prototipo académico · MVP de productos agrícolas locales</p></footer>
    {selected&&<div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}>×</button><p className="eyebrow">DETALLE DEL PRODUCTO</p><h2>{selected.name}</h2><p>{selected.description}</p><h3>{money(selected.price)} / {selected.unit}</h3><p>Disponibilidad: {selected.quantity} {selected.unit}</p>{user?.role==='buyer'?<form onSubmit={createOrder}><label>Cantidad solicitada<input type="number" min="1" max={selected.quantity} value={qty} onChange={e=>setQty(e.target.value)}/></label><p className="total">Total estimado: {money(selected.price*Number(qty))}</p><button className="primary full">Enviar pedido</button></form>:<p className="hint">{!user?'Inicia sesión como comprador para realizar un pedido.':'Esta opción está disponible para cuentas de comprador.'}</p>}</div></div>}
  </div>;
}
function OrderList({orders,producer=false,onUpdate=()=>{}}){
  if(!orders.length)return <div className="empty">Todavía no hay pedidos registrados.</div>;
  return <div className="orders">{orders.map(o=><article className="order-row" key={o.id}><div><b>{o.productName}</b><p>{producer?`Comprador: ${o.buyerName}`:`Cantidad: ${o.quantity} ${o.unit}`} · {new Date(o.createdAt).toLocaleDateString('es-CO')}</p>{producer&&<p>{o.quantity} {o.unit} · {money(o.total)}</p>}</div><div className="order-end"><span className={`pill ${o.status.toLowerCase()}`}>{o.status}</span>{producer&&o.status==='Pendiente'&&<div className="actions"><button onClick={()=>onUpdate(o.id,'Aceptado')}>Aceptar</button><button className="danger-text" onClick={()=>onUpdate(o.id,'Rechazado')}>Rechazar</button></div>}</div></article>)}</div>;
}
