import './App.css'
import React ,{useState,createContext} from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ScrollToTop from "./components/ScrollToTop";

import Home from './pages/Home/Home'

import Store from './pages/Store/Store'
import Cart from './pages/Cart/Cart'
import Account from './components/Account/Account';

import ProductDetails from './pages/ProductDetails/ProductDetails'
import SearchResults from './pages/SearchResults/SearchResults'
import ErrorPage from './pages/ErrorPage'
import Layout from './components/Layout'
import Authentication from './components/Authentication'
import { FirebaseProvider } from './components/FirebaseContext/Firebase'
import WinScrollProvider from "./components/WinScrollProvider/WinScrollProvider";
import  {ScrollData}  from './components/ScrollData/ScrollData';
import LoadingBird from './pages/LoadingPage';
import Testing from './components/Testing/Testing';
import SmoothScroll from './components/SmoothScrolling';
import { PageTransitionProvider } from './components/PageTransitionContext';
import { StoreDataProvider } from './components/StoreDataContext';
import { StoreFilterProvider } from './components/StoreFilterContext';
import ProfileLayout from './components/ProfileLayout/ProfileLayout';
import ProfileOverview from './components/ProfileLayout/ProfileOverview/ProfileOverview';
import OrdersSection from './components/ProfileLayout/OrdersSection/OrdersSection';
import WishlistSection from './components/ProfileLayout/WishlistSection/WishlistSection';
import AccountDetails from './components/ProfileLayout/AccountDetails/AccountDetails';
import MarketingSection from './components/ProfileLayout/MarketingSection/MarketingSection';
import RepairSection from './components/ProfileLayout/RepairSection/RepairSection';
export const BreadCrumbContext = createContext()
function App() {
  



  return (
    <SmoothScroll>
      <PageTransitionProvider>
    <BrowserRouter>
     <ScrollData>
    <WinScrollProvider>
           <StoreDataProvider>
        <StoreFilterProvider>
    <FirebaseProvider >
    <ScrollToTop />
    <Routes>
      <Route element = {<Layout/>}>
      <Route path="/" element={<Home/>}/>
      
      <Route path="/store" element={<Store/>}/>
      <Route path="/store/:id" element={<ProductDetails/>}/>
      <Route path="/search/:product" element={<SearchResults/>}/>
      <Route element={<Authentication/>}>
       <Route path="/cart" element={<Cart/>}/>
       </Route>
      <Route path="/login" element={<Account/>}/>

      <Route path="/profile" element={<ProfileLayout />}>
  <Route index element={<ProfileOverview />} />
   <Route path="orders" element={<ProfileOverview />} />
  <Route path="wishlist" element={<WishlistSection />} /> 
  <Route path="details" element={<AccountDetails />} /> 
  <Route path="marketing" element={<MarketingSection />} /> 
  <Route path="repairs" element={<RepairSection />} /> 
</Route>

       <Route path="/testing" element={<Testing/>}/>
      </Route>
      <Route path="*" element={<ErrorPage/>}/>
      
    </Routes>
    
    </FirebaseProvider>
    </StoreFilterProvider>
     </StoreDataProvider>
    </WinScrollProvider>
    </ScrollData>
    </BrowserRouter>
    </PageTransitionProvider>
    </SmoothScroll>
  )
}

export default App
