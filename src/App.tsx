import './App.css';
import etsy from '../data/etsy.json';
import Listing from './Listing';

const dataListing = etsy.map(item => ({
  listing_id: item.listing_id,
  url: item.url || '',
  MainImage: { url570xN: item.MainImage?.url_570xN || '' },
  title: item.title || '',
  currency_code: item.currency_code || '',
  price: item.price || '',
  quantity: item.quantity || 1,
}));

function App() {
  return (
    <div className='container'>
      <Listing items={ dataListing } />
    </div>
  );
}

export default App;
