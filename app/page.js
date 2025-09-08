'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ShoppingCart, X } from 'lucide-react';

const produitsAlimentaires = [
  { id: 1, nom: "Jus de Goyave", prix: 4.99, image: "/images/jus-goyave.jpg" },
  { id: 2, nom: "Épices Créoles", prix: 7.99, image: "/images/epices.jpg" },
  { id: 3, nom: "Riz Haïtien", prix: 12.5, image: "/images/riz.jpg" },
  { id: 4, nom: "Pikliz", prix: 5.0, image: "/images/pikliz.jpg" },
];

const produitsCosmetiques = [
  { id: 5, nom: "Crème Karité", prix: 14.99, image: "/images/creme-karite.jpg" },
  { id: 6, nom: "Savon Naturel", prix: 6.5, image: "/images/savon.jpg" },
  { id: 7, nom: "Huile de Coco", prix: 9.99, image: "/images/huile-coco.jpg" },
  { id: 8, nom: "Lotion Tropicale", prix: 11.0, image: "/images/lotion.jpg" },
];

const PAYMENT_LINK = ""; // Remplacer par ton Stripe Payment Link

function formatCAD(n) {
  return new Intl.NumberFormat("fr-CA", { style: "currency", currency: "CAD" }).format(n);
}

export default function Page() {
  const [panier, setPanier] = useState([]);
  const [ouvert, setOuvert] = useState(false);

  const ajouterAuPanier = (produit) => {
    setPanier([...panier, produit]);
    setOuvert(true);
  };

  const retirerDuPanier = (index) => {
    setPanier(panier.filter((_, i) => i !== index));
  };

  const total = panier.reduce((s, p) => s + p.prix, 0);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-[#8b5a2b] text-white p-6 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-2xl font-bold">Rabais Mache Goute 4 Saisons</h1>
        <button onClick={() => setOuvert(true)} className="flex items-center gap-2 bg-white text-[#8b5a2b] px-3 py-1 rounded">
          <ShoppingCart className="w-4 h-4" /> Panier ({panier.length})
        </button>
      </header>

      {/* Produits alimentaires */}
      <section className="p-6 flex-1">
        <h2 className="text-xl font-bold mb-4">Produits Alimentaires</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {produitsAlimentaires.map((p) => (
            <div key={p.id} className="bg-white rounded-xl shadow p-4">
              <Image src={p.image} alt={p.nom} width={300} height={200} className="rounded-lg object-cover w-full h-40" />
              <h3 className="mt-2 font-semibold">{p.nom}</h3>
              <p className="text-[#8b5a2b]">{formatCAD(p.prix)}</p>
              <button onClick={() => ajouterAuPanier(p)} className="mt-2 w-full bg-[#8b5a2b] text-white rounded py-1">Ajouter</button>
            </div>
          ))}
        </div>
      </section>

      {/* Produits cosmétiques */}
      <section className="p-6 bg-white">
        <h2 className="text-xl font-bold mb-4">Produits Cosmétiques</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {produitsCosmetiques.map((p) => (
            <div key={p.id} className="bg-[#fdfdfd] rounded-xl shadow p-4">
              <Image src={p.image} alt={p.nom} width={300} height={200} className="rounded-lg object-cover w-full h-40" />
              <h3 className="mt-2 font-semibold">{p.nom}</h3>
              <p className="text-[#8b5a2b]">{formatCAD(p.prix)}</p>
              <button onClick={() => ajouterAuPanier(p)} className="mt-2 w-full bg-[#8b5a2b] text-white rounded py-1">Ajouter</button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#8b5a2b] text-white text-center p-6">
        <p>Adresse : 5563 BLV Leger, Montréal-Nord QC H1G 1K4</p>
        <p>Téléphone : 438-920-1227</p>
        <p>Heures : 9h AM – 10h PM</p>
        <div className="flex justify-center gap-6 mt-2">
          <a href="https://facebook.com">Facebook</a>
          <a href="https://instagram.com">Instagram</a>
          <a href="https://tiktok.com">TikTok</a>
        </div>
      </footer>

      {/* Panier (drawer) */}
      {ouvert && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOuvert(false)} />
          <div className="absolute right-0 top-0 h-full w-full sm:w-[420px] bg-white shadow-2xl flex flex-col">
            <div className="p-4 border-b flex items-center justify-between">
              <h3 className="text-lg font-semibold">Votre panier</h3>
              <button onClick={() => setOuvert(false)}><X className="w-5 h-5" /></button>
            </div>

            <div className="p-4 flex-1 overflow-auto space-y-3">
              {panier.length === 0 && <p className="text-gray-500">Votre panier est vide.</p>}
              {panier.map((p, i) => (
                <div key={i} className="flex items-center gap-3 border rounded p-2">
                  <Image src={p.image} alt={p.nom} width={50} height={50} className="rounded" />
                  <div className="flex-1">
                    <div>{p.nom}</div>
                    <div className="text-sm text-gray-600">{formatCAD(p.prix)}</div>
                  </div>
                  <button onClick={() => retirerDuPanier(i)} className="text-red-500">Retirer</button>
                </div>
              ))}
            </div>

            <div className="p-4 border-t">
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>{formatCAD(total)}</span>
              </div>
              <button
                disabled={panier.length === 0 || !PAYMENT_LINK}
                onClick={() => {
                  if (!PAYMENT_LINK) {
                    alert('Ajoute ton Stripe Payment Link dans le code !');
                    return;
                  }
                  window.location.href = PAYMENT_LINK;
                }}
                className="mt-3 w-full bg-[#8b5a2b] text-white py-2 rounded"
              >
                Payer maintenant
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}