import React from 'react'
import { Globe , Heart , MessageCircle , Zap } from 'lucide-react'

const footer = () => {
  return (
    <div className='footer flex flex-col gap-6 h-70 pt-10'>

        <div className='flex gap-20 justify-around' >
            {/* Store Name */}
            <div>
                <h2 className='text-blue-800 text-2xl mb-2 flex gap-1 items-center' >
                    <Zap size={25} strokeWidth={1.8} className='text-blue-800' />
                    Koda Store
                </h2>
                <p className='w-80 text-mist-300' >
                    Shop the future, delivered today. Premium products at the best prices with fast delivery across Egypt.
                </p>
            </div>
            {/* Links */}
            <div>
                <h2 className='font-bold mb-2' >Quick Links</h2>
                <div className='footer-links flex flex-col text-mist-300' >
                    <a href="#">Shop</a>
                    <a href="#">My Orders</a>
                    <a href="#">Wishlist</a>
                    <a href="#">Profile</a>
                </div>
                
            </div>
            {/* Social media */}
            <div>
                <h2 className='font-bold mb-2' >Follow Us</h2>

                {/* Icons */}
                <div className='flex gap-3 ' >
                    <Globe         size={35} strokeWidth={1.8} className='bg-gray-600 p-2 rounded-full hover:text-blue-800' />
                    <MessageCircle size={35} strokeWidth={1.8} className='bg-gray-600 p-2 rounded-full hover:text-blue-800' />
                    <Heart         size={35} strokeWidth={1.8} className='bg-gray-600 p-2 rounded-full hover:text-blue-800' />
                </div>

            </div>
        </div>

        <hr className='mx-30 text-gray-500' />
        <div className='text-center text-mist-300' >© 2026 Koda Store. All rights reserved.</div>

    </div>
    )
}

export default footer