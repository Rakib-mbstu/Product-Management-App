import { Heart, ShoppingCart } from "lucide-react";

export default function ProductCard({product}) {
    return(
        <div
              key={product.id}
              style={{
                background: 'var(--foreground)',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                height: '100%'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 12px 16px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
              }}
            >
              <div style={{
                position: 'relative',
                width: '100%',
                paddingBottom: '100%',
                overflow: 'hidden',
                background: 'var(--color-muted)'
              }}>
                <img
                  src={product.images[0]}
                  alt={product.name}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />

                <button
                  onClick={() => toggleWishlist(product.id)}
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background:  'var(--color-accent)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '44px',
                    height: '44px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <Heart
                    size={24}
                    // fill={wishlist[product.id] ? 'white' : 'none'}
                    // color={wishlist[product.id] ? 'white' : 'var(--color-accent)'}
                  />
                </button>

                <div style={{
                  position: 'absolute',
                  bottom: '12px',
                  left: '12px',
                  background: 'var(--color-primary)',
                  color: 'var(--background)',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  fontSize: '0.875rem',
                  fontWeight: '600'
                }}>
                  {product.category}
                </div>
              </div>

              <div style={{
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                flex: 1,
                background: 'var(--foreground)',
                color: 'var(--background)'
              }}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: 'bold',
                  marginBottom: '0.5rem',
                  color: 'var(--color-secondary)'
                }}>
                  {product.name}
                </h3>

                <p style={{
                  fontSize: '0.9rem',
                  color: 'var(--color-muted)',
                  marginBottom: '1rem',
                  flex: 1,
                  lineHeight: '1.5'
                }}>
                  {product.description}
                </p>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderTop: '1px solid rgba(255,255,255,0.1)',
                  paddingTop: '1rem'
                }}>
                  <span style={{
                    fontSize: '1.75rem',
                    fontWeight: 'bold',
                    color: 'var(--color-secondary)'
                  }}>
                    ৳{product.price}
                  </span>

                  <button style={{
                    background: 'var(--color-primary)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '10px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    transition: 'background 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'var(--color-accent)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'var(--color-primary)';
                  }}
                  >
                    <ShoppingCart size={20} />
                    Add
                  </button>
                </div>
              </div>
            </div>
    )
}