import './App.css';
import Header from './component/Header';
import Product from './component/Product';
import { Context } from './component/Context';
import { useRef, useState } from 'react';
import Shopping from './component/Shopping';
import Cart from './component/Cart';

function App() {
  const [shopList, setShopList] = useState([]);
  const [show, setShow] = useState(true);
  const [money, setMoney] = useState(5000 + Math.round(Math.random() * 3000) * 20);
  const [bgColor, setBgColor] = useState('#000000');
  const [total, setTotal] = useState(0);
  const globalRef = useRef();
  const [openClosed, setOpenClosed] = useState(false);

  const [openCard, setOpenCard] = useState(false);

  const addElement = (Element) => {
    // kochakin sexmeluc zangvacum avelacru naxordi koxkic msiht norin
    setShopList([...shopList, Element]);
  }

  const removeElement = (id) => {
    setShopList([...shopList.filter(del => del !== id)]);
  }

  let object = {
    shopList, setShopList,
    show, setShow,
    addElement,
    globalRef,
    money, setMoney,
    bgColor, setBgColor,
    total, setTotal,
    openClosed, setOpenClosed,
    removeElement,
    openCard, setOpenCard
  }

  return (
    <Context.Provider value={object}>
      <div className="App">
        <Header />
        <Product />
        <Shopping />
        <Cart />
      </div>
    </Context.Provider>
  );
}

export default App;