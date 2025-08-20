import Header from './Header';
import Navigation from './Navigation';
import Menu from './Menu';
import Article from './Article';
import Main from './Main';

const UserLayout = () => {
  return (
    <div style={{ fontFamily: 'sans-serif' }}>
      <Header />
      <Navigation />
      <div style={{ display: 'flex' }}>
        <Menu />
        <Main />
        <Article />
      </div>
    </div>
  );
};

export default UserLayout;
