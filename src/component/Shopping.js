import './Shopping.css';
import { useContext, useState } from 'react';
import { Context } from './Context';
import { AiFillDelete } from 'react-icons/ai';

export default function Shopping() {
  const elem = useContext(Context);
  const [forMoney, setForMoney] = useState(0);
  const [forCount, setForCount] = useState(1);

  let openClosed = {
    clipPath: elem.openClosed
      ? 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)'
      : 'polygon(0 0, 0 0, 0 100%, 0% 100%)'
  }

  return (
    <div className='shoppingDetal' style={openClosed}>
      <div className="forScrollY">
        {
          elem.shopList.map((shop, index) => {
            return (
              <div className="shopBox" key={shop.id}>
                <div className="effectLazer"></div>
                <section>
                  <img src={shop.picture} alt="" />
                  <p>{shop.name}</p>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum officiis natus enim. Nisi hic ducimus soluta, quis corrupti sed?
                  </p>
                  <p>{shop.price}֏</p>
                  <div className="buttons">
                    <button onClick={() => {
                      if (shop.quanity <= 1) {
                        return false;
                      }
                      else {
                        elem.setMoney(elem.money + shop.isQuan);
                        elem.setTotal(elem.total - shop.isQuan);
                        setForMoney(shop.price -= shop.isQuan);
                        setForCount(shop.quanity -= 1);
                      }
                    }}>-</button>
                    <p>{shop.quanity}</p>
                    <button onClick={() => {
                      if (elem.money < shop.isQuan) {
                        return false;
                      }
                      else {
                        elem.setMoney(elem.money - shop.isQuan);
                        elem.setTotal(elem.total + shop.isQuan);
                        setForMoney(shop.price += shop.isQuan);
                        setForCount(shop.quanity += 1);
                      }
                    }}>+</button>
                  </div>
                  <button onClick={() => {
                    if (elem.shopList.length <= 1) {
                      document.body.style.overflow = 'visible';
                      elem.setOpenClosed(false);
                    }
                    elem.setMoney(elem.money + shop.price);
                    elem.setTotal(elem.total - shop.price);
                    elem.removeElement(shop);
                  }}>
                    <AiFillDelete />
                  </button>
                </section>
              </div>
            )
          })
        }
        <button>Total : {elem.total}֏</button>
        <button onClick={() => {
            elem.setOpenCard(true);
        }}>Pay With Cart</button>
      </div>
    </div>
  )
}