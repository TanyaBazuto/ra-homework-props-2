interface ListingItem {
  listing_id: number,
  url: string,
  MainImage: { url570xN: string },
  title: string,
  currency_code: string,
  price: string,
  quantity: number
}

const currencyPrice = (currency_code: string, price: string) => {
  if (currency_code === 'USD') {
    return '$' + price;
  } else if (currency_code === 'EUR') {
    return '€' + price;
  } else {
    return price + ' ' + currency_code;
  }
};

const classQuantity = (quantity: number) => {
  if (quantity <= 10) {
    return <p className="item-quantity level-low">{quantity} left </p>;
  } else if (quantity > 10 && quantity <= 20) {
    return <p className="item-quantity level-medium ">{quantity} left </p>;
  } else {
    return <p className="item-quantity level-high  ">{quantity} left </p>;
  }
};

function Listing({ items = [] }: { items: ListingItem[] }) {
  const listingItems = items.map(item => (
    <div className='item' key={ item.listing_id }>
      <div className='item-image'>
        <a href={ item.url }>
          <img src={ item.MainImage.url570xN } alt={ item.title } />
        </a>
      </div>
      <div className='item-details'>
        <p className='item-title'>
          {item.title.length > 50 ? item.title.slice(0, 51) + "..." : item.title}
        </p>
        <p className='item-price'>{ currencyPrice(item.currency_code, item.price) }</p>
        {classQuantity(item.quantity)}
      </div>
    </div>
  ));
  return <div className='item-list'>{ listingItems }</div>;
}

export default Listing;