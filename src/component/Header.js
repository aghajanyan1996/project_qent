import { AiFillShopping } from 'react-icons/ai';
import './Header.css';
import { useState } from 'react';
import { CgColorPicker } from 'react-icons/cg';
import { useContext } from 'react';
import { Context } from './Context';

export default function Header() {
    const elem = useContext(Context);
    const [counts, setCounts] = useState(false);

    return (
        <header>
            <div className="effectHeader"></div>
            <div className="header">
                <h1 onClick={() => {
                    window.location.reload();
                }}>Only Shop</h1>
                <section>
                    <h4 ref={elem.globalRef}></h4>
                    <h4>{elem.money}֏</h4>
                </section>
                <div className="buttons">
                    <button onClick={() => {
                        if (counts === false) {
                            setCounts(true);
                            elem.setOpenClosed(!elem.openClosed);
                            document.body.style.overflow = 'hidden';
                        }
                        else {
                            setCounts(false);
                            elem.setOpenClosed(!elem.openClosed);
                            document.body.style.overflow = 'visible';
                        }
                    }}>
                        <p>{elem.shopList.length}</p>
                        <AiFillShopping />
                    </button>
                    <button>
                        <input type="color" onChange={(event) => {
                            elem.setBgColor(event.target.value);
                        }} />
                        <CgColorPicker />
                    </button>
                </div>
            </div>
        </header>
    )
}