'use client';

import { useState } from 'react';
import ProductCard from './components/productCard';

export default function Home() {
  const products = [
  {
    id: "fdc51e3b-3db8-42bd-ad71-b20398179167",
    name: "Test1",
    description: "This is a test product",
    images: ["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&w=400"],
    price: 1000,
    category: "Furniture"
  },
  {
    id: "6b31eb14-6c38-4416-bb85-1d42a7a21832",
    name: "Bulbul Heights",
    description: "Breathable running shoes with responsive foam midsole and grippy outsole.",
    images: ["https://thumbs.dreamstime.com/b/projects-concept-black-chalkboard-d-rendering-handwritten-top-view-office-desk-lot-business-office-supplies-79906734.jpg"],
    price: 1200,
    category: "Shoes"
  },
  {
    id: "9c07d1b4-63ac-49e5-86c8-a86672812d17",
    name: "hello",
    description: "hello world",
    images: ["https://plus.unsplash.com/premium_photo-1661338863383-563eda764ea1?ixlib=rb-4.0.3&w=400"],
    price: 1000,
    category: "Testing Category"
  }
];
  return (
    <div style={{ 
      background: 'var(--background)', 
      color: 'var(--foreground)',
      minHeight: '100vh',
      padding: '2rem 1rem'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}