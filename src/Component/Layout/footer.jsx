import React from 'react'
import { Globe , Heart , MessageCircle } from 'lucide-react'

const footer = () => {
  return (
    <div className='flex flex-col'>

        <div>
            {/* Store Name */}
            <div>
                <h2>Koda Store</h2>
                <p>
                    Shop the future, delivered today. Premium products at the best prices with fast delivery across Egypt.
                </p>
            </div>
            {/* Links */}
            <div>
                <h2>Quick Links</h2>
                <a href="#">Shop</a>
                <a href="#">My Orders</a>
                <a href="#">Wishlist</a>
                <a href="#">Profile</a>
            </div>
            {/* Social media */}
            <div>
                <h2>Follow Us</h2>

                {/* Icons */}
                <div>
                    <Globe         size={18} strokeWidth={1.8} />
                    <MessageCircle size={18} strokeWidth={1.8} />
                    <Heart         size={18} strokeWidth={1.8} />
                </div>

            </div>
        </div>

        <br />
        <div>© 2026 Koda Store. All rights reserved.</div>

    </div>
    )
}

export default footer