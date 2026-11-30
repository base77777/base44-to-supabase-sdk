import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Favorites from './pages/Favorites'
import About from './pages/About'
import Contact from './pages/Contact'
import Account from './pages/Account'
import Terms from './pages/Terms'
import SizeGuide from './pages/SizeGuide'
import Shipping from './pages/Shipping'
import TrackOrder from './pages/TrackOrder'
import Export from './pages/Export'
import MediaLibrary from './pages/MediaLibrary'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="product/:slug" element={<Product />} />
        <Route path="cart" element={<Cart />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="account" element={<Account />} />
        <Route path="terms" element={<Terms />} />
        <Route path="size-guide" element={<SizeGuide />} />
        <Route path="shipping" element={<Shipping />} />
        <Route path="track-order" element={<TrackOrder />} />
        <Route path="export" element={<Export />} />
        <Route path="media" element={<MediaLibrary />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
