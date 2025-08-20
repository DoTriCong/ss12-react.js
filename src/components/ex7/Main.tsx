import Cart from './Cart';

const Main = () => {
  return (
    <main style={{ flex: 1, padding: '10px', display: 'flex', flexWrap: 'wrap' }}>
      {[1, 2, 3, 4].map((i) => (
        <Cart key={i} index={i} />
      ))}
    </main>
  );
};

export default Main;
