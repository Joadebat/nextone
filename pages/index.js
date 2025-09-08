import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'

const PAYMENT_LINK = process.env.NEXT_PUBLIC_PAYMENT_LINK || ''

const produitsAlimentaires = [
  { id: 'a1', nom: 'Jus de Goyave (1L)', prix: 4.99, image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?q=80&w=1200&auto=format&fit=crop' },
  { id: 'a2', nom: 'Épices Créoles (200g)', prix: 7.99, image: 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1200&auto=format&fit=crop' },
  { id: 'a3', nom: 'Riz Haïtien (2kg)', prix: 12.5, image: 'https://images.unsplash.com/photo-1514510370714-de39b3782438?q=80&w=1200&auto=format&fit=crop' },
  { id: 'a4', nom: 'Pikliz (350ml)', prix: 5.0, image: 'https://images.unsplash.com/photo-1626719388357-47cd1c8a54d2?q=80&w=1200&auto=format&fit=crop' },
]

const produitsCosmetiques = [
  { id: 'c1', nom: 'Crème Karité 200ml', prix: 14.99, image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=1200&auto=format&fit=crop' },
  { id: 'c2', nom: 'Savon Naturel parfumé', prix: 6.5, image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop' },
  { id: 'c3', nom: 'Huile de Coco 500ml', prix: 9.99, image: 'https://images.unsplash.com/photo-1504203700685-5c7a0b6b3a8b?q=80&w=1200&auto=format&fit=crop' },
  { id: 'c4', nom: 'Lotion Tropicale 250ml', prix: 11.0, image: 'https://images.unsplash.com/photo-1556228720-3d1c4a6a9f2f?q=80&w=1200&auto=format&fit=crop' },
]

function formatCAD(n){ return new Intl.NumberFormat('fr-CA',{style:'currency',currency:'CAD'}).format(n) }

export default function Home(){
  const [cart, setCart] = useState([])
  const [open, setOpen] = useState(false)

  useEffect(()=>{ document.body.style.scrollBehavior = 'smooth' },[])

  const add = (p)=>{ setCart(c=>{ const f=c.find(x=>x.id===p.id); if(f) return c.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x); return [...c,{...p,qty:1}] }); setOpen(true) }
  const remove = (id)=> setCart(c=>c.filter(x=>x.id!==id))
  const changeQty = (id,qty)=> setCart(c=>c.map(x=>x.id===id?{...x,qty:Math.max(1,qty)}:x))
  const subtotal = useMemo(()=> cart.reduce((s,p)=> s + p.prix * p.qty, 0), [cart])

  return (<div className="min-h-screen bg-gradient-to-b from-[#f3e9dc] to-[#d2b48c] text-gray-900 font-sans">
    <header className="fixed top-0 left-0 right-0 bg-[#8b5a2b] text-white z-40">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 md:px-8 py-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#8b5a2b] rounded flex items-center justify-center text-white font-bold">RM</div>
          <div>
            <div className="text-lg font-bold">Rabais Mache Goute 4 Saisons</div>
            <div className="text-sm opacity-90">Produits alimentaires & cosmétiques caribéens</div>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#alimentaires" className="hover:underline">Alimentaires</a>
          <a href="#cosmetiques" className="hover:underline">Cosmétiques</a>
          <a href="#contact" className="hover:underline">Contact</a>
          <button onClick={()=>setOpen(true)} className="bg-[#f3e9dc] text-[#8b5a2b] px-3 py-2 rounded">Panier ({cart.reduce((s,p)=>s+p.qty,0)})</button>
        </nav>
        <div className="md:hidden">
          <button onClick={()=>setOpen(true)} className="bg-[#f3e9dc] text-[#8b5a2b] px-3 py-2 rounded">Panier ({cart.reduce((s,p)=>s+p.qty,0)})</button>
        </div>
      </div>
    </header>
    <div className="h-20" />
    <main className="max-w-6xl mx-auto px-4 md:px-8 py-8">
      <section className="bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2 mb-8">
        <div className="p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[#8b5a2b] mb-3">Saveurs & Soins des îles, toute l'année</h2>
          <p className="text-gray-700 mb-6">Découvrez nos spécialités caribéennes : aliments authentiques et cosmétiques naturels. Qualité, petits prix et service chaleureux.</p>
          <div className="flex gap-3">
            <a href="#alimentaires" className="px-4 py-2 rounded bg-[#8b5a2b] text-white">Voir les aliments</a>
            <a href="#cosmetiques" className="px-4 py-2 rounded bg-[#f3e9dc] text-[#8b5a2b]">Voir les cosmétiques</a>
          </div>
        </div>
        <div className="hidden md:block relative h-72">
          <Image src="https://images.unsplash.com/photo-1505576391880-8253f9b5529f?q=80&w=1200&auto=format&fit=crop" alt="Tropical" fill style={{objectFit:'cover'}} />
        </div>
      </section>

      <section id="alimentaires" className="mb-8">
        <h3 className="text-2xl font-bold text-[#5b3f2a] mb-4">Produits Alimentaires</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {produitsAlimentaires.map(p=> (
            <article key={p.id} className="bg-white rounded-xl overflow-hidden shadow">
              <div className="relative h-44 w-full"><Image src={p.image} alt={p.nom} fill style={{objectFit:'cover'}} /></div>
              <div className="p-4">
                <h4 className="font-semibold mb-1">{p.nom}</h4>
                <div className="flex items-center justify-between">
                  <div className="text-[#8b5a2b] font-bold">{formatCAD(p.prix)}</div>
                  <button onClick={()=>add(p)} className="bg-[#8b5a2b] text-white px-3 py-2 rounded">Ajouter</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="cosmetiques" className="max-w-4xl mx-auto mb-8 bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-2xl font-bold text-[#5b3f2a] text-center mb-6">Produits Cosmétiques</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {produitsCosmetiques.map(p=> (
            <article key={p.id} className="flex gap-4 items-center bg-white rounded-xl overflow-hidden shadow p-3">
              <div className="relative w-28 h-28"><Image src={p.image} alt={p.nom} fill style={{objectFit:'cover'}} /></div>
              <div className="flex-1">
                <h4 className="font-semibold">{p.nom}</h4>
                <div className="flex items-center justify-between mt-3">
                  <div className="text-[#8b5a2b] font-bold">{formatCAD(p.prix)}</div>
                  <button onClick={()=>add(p)} className="bg-[#8b5a2b] text-white px-3 py-2 rounded">Ajouter</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#fff8ef] p-6 rounded-xl">
            <h4 className="font-bold text-lg mb-2">Adresse & Contact</h4>
            <p>5563 BLV Leger, Montreal-Nord, QC H1G 1K4</p>
            <p className="mt-2">Téléphone : <a href="tel:4389201227" className="underline">438-920-1227</a></p>
            <p className="mt-2 text-sm text-gray-600">Heures : 9h AM – 10h PM</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h4 className="font-bold text-lg mb-2">Contact</h4>
            <form onSubmit={(e)=>{ e.preventDefault(); alert('Merci ! Votre message a été envoyé (exemple).') }} className="grid gap-3">
              <input className="border p-2 rounded" placeholder="Nom" required />
              <input type="email" className="border p-2 rounded" placeholder="Email" required />
              <textarea className="border p-2 rounded" placeholder="Message" rows={4} />
              <div className="flex justify-end"><button className="bg-[#8b5a2b] text-white px-4 py-2 rounded">Envoyer</button></div>
            </form>
          </div>
        </div>
      </section>
    </main>

    <footer className="mt-12 bg-[#8b5a2b] text-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="font-bold">Rabais Mache Goute 4 Saisons</div>
          <div className="text-sm">© 2025 Tous droits réservés</div>
        </div>
        <div className="text-center">
          <div>5563 BLV Leger, Montreal-Nord, QC H1G 1K4</div>
          <div className="flex items-center justify-center gap-4 mt-3">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a>
          </div>
        </div>
        <div className="text-sm opacity-90">Suivez-nous sur Facebook · Instagram · TikTok</div>
      </div>
    </footer>

    {/* Cart Drawer */}
    {open && (
      <div className="fixed inset-0 z-50">
        <div className="absolute inset-0 bg-black/40" onClick={()=>setOpen(false)} />
        <div className="absolute right-0 top-0 h-full w-full sm:w-[460px] bg-white shadow-2xl flex flex-col">
          <div className="p-4 border-b flex items-center justify-between">
            <h3 className="text-xl font-semibold">Votre panier</h3>
            <button onClick={()=>setOpen(false)} className="p-2 rounded-full hover:bg-gray-100">X</button>
          </div>
          <div className="p-4 flex-1 overflow-auto space-y-3">
            {cart.length===0 && <p className="text-gray-500">Votre panier est vide.</p>}
            {cart.map(item=> (
              <div key={item.id} className="flex items-center gap-3 border rounded-xl p-3">
                <div className="relative w-16 h-16"><Image src={item.image} alt={item.nom} fill style={{objectFit:'cover'}} /></div>
                <div className="flex-1">
                  <div className="font-medium">{item.nom}</div>
                  <div className="text-sm text-gray-600">{formatCAD(item.prix)}</div>
                  <div className="mt-2 flex items-center gap-2">
                    <button onClick={()=>changeQty(item.id, item.qty-1)} className="px-2 py-1 border rounded">-</button>
                    <div className="px-3">{item.qty}</div>
                    <button onClick={()=>changeQty(item.id, item.qty+1)} className="px-2 py-1 border rounded">+</button>
                  </div>
                </div>
                <button onClick={()=>remove(item.id)} className="text-sm text-red-500">Supprimer</button>
              </div>
            ))}
          </div>
          <div className="p-4 border-t space-y-2">
            <div className="flex items-center justify-between"><span className="text-gray-600">Sous-total</span><span className="font-semibold">{formatCAD(subtotal)}</span></div>
            <div className="flex gap-2">
              <button disabled={cart.length===0} onClick={()=>{ if(!PAYMENT_LINK||PAYMENT_LINK.includes('your_payment_link')){ alert('Pas de lien Stripe configuré. Remplacez NEXT_PUBLIC_PAYMENT_LINK dans .env.local'); return } window.location.href = PAYMENT_LINK }} className="flex-1 bg-[#8b5a2b] text-white px-4 py-2 rounded">Payer maintenant</button>
              <button onClick={()=>{ setCart([]); alert('Panier vidé (exemple)') }} className="flex-1 border rounded px-4 py-2">Vider</button>
            </div>
            <p className="text-xs text-gray-500">Paiement sécurisé via Stripe. Taxes & livraison calculées à la caisse.</p>
          </div>
        </div>
      </div>
    )}
  </div>)
}
