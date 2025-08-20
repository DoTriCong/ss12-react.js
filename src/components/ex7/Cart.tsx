const Cart = ({ index }: { index: number }) => {
  return (
    <div style={{ border: '1px solid #999', padding: '10px', margin: '5px' }}>
      <p>Cart {index}</p>
    </div>
  );
};

export default Cart;
