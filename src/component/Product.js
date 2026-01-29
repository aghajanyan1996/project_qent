import './Product.css';
import React, { useContext } from 'react';
import { arrayObject } from './list';
import { TbShoppingCartShare } from 'react-icons/tb';
import { Context } from './Context';

export default function Product() {
  const elemObject = useContext(Context);
  return (
    <div className='product'>
      {
        arrayObject.map((elem, index) => {
          return (
            <div className="items" key={elem.id}>
              <div className="effectDetal"></div>
              <div className="itemsBox">
                <h3 className='name'>{elem.name}</h3>
                <div className="pictures" style={{ background: `linear-gradient(${elemObject.bgColor}5a, transparent), url(${elem.picture})` }}></div>
                <p className='p'>
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quae qui saepe quidem nihil necessitatibus mollitia atque odio soluta molestiae.
                </p>
                <h3 className='price'>{elem.price}֏</h3>
                <button className='shoppingButton' onClick={() => {
                  if (elemObject.shopList.includes(elem)) {
                    return false;
                  }
                  else {
                    if (elemObject.money < elem.isQuan) {
                      return false
                    }
                    else {
                      elemObject.addElement(elem);
                      elemObject.globalRef.current.style.opacity = '1';
                      elemObject.globalRef.current.textContent = elem.name;
                      setTimeout(() => { elemObject.globalRef.current.style.opacity = '0' }, 2000);
                      elemObject.setMoney(elemObject.money - elem.isQuan);
                      elemObject.setTotal(elemObject.total + elem.isQuan)
                    }
                  }
                }}>
                  <TbShoppingCartShare />
                </button>
              </div>
            </div>
          )
        })
      }
    </div>
  )
}