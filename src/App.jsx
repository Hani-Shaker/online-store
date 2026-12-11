// import React from 'react'
// import Navbar from './Component/Layout/Navbar';
// import Footer from './Component/Layout/footer';
// import {useState} from 'react'
// import Home from './Component/Layout/Home/Home';

// const App = () => {
//   const [activeTab , setActiveTab] = useState('home');

//   return (
//     <div> 
//       <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

//       <main>
//         { activeTab === "home"      && <Home/>  }
//         { activeTab === "shop"      && <div> render shop content </div> }
//         { activeTab === "myOrders"  && <div> render my orders content </div> }
//         { activeTab === "Whishlist" && <div> ernder Whishlist content </div> }
        
//         <Footer/>
//       </main>
//     </div>

//   )
// }

// export default App





// react router

import React from "react";
import Navbar from "./Component/Layout/Navbar";
import Footer from "./Component/Layout/footer";
import Home from "./Component/Layout/Home/Home";
import Shop from "./Component/Layout/Shop/Shop";

import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;
