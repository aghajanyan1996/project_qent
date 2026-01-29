import { useRef, useState } from 'react';
import './Cart.css';
import { FiChevronLeft } from 'react-icons/fi';
import { AutoTabProvider } from 'react-auto-tab';
import { useContext } from 'react';
import { Context } from './Context';

// npm install react-auto-tab => Aftomat Tab Mer Poxaren, Dostup Bolor inputnneri nersum;

export default function Cart() {
    const value = useContext(Context);
    
    let activeCard = {
        clipPath : value.openCard 
                 ? 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)'
                 : 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)'
    };
    
    const refOne = useRef();
    const refTwo = useRef();
    const refTree = useRef();
    const refFour = useRef();

    const [valid, setValid] = useState({
        number: '',
        cvv: '',
        date: '',
        name: ''
    });
    
    const handlerChange = (e, failed) => {
        setValid({ ...valid, [failed]: e.target.value });
    }

    const [x, setX] = useState(false);

    let stylesCartDetal = {
        transform: x ? 'rotateY(0deg)' : 'rotateY(180deg)'
    }

    // Regexp => Taracq Chenq bacum Code Greluc;
    // ^   => Sksi;
    // //  => Comment => Sahman;
    // $   => Save, Code_in;
    // [Ա-Ֆ] => Nshwac Tarow Sksi Verjana => 1_in Tary;
    // \d{1} => Miayn Karox es Grel Tiw;
    // \s    => Space Taracutyun;
    // +     => Sharunakeli;

    const validNumber = /^\d{4}-\d{4}-\d{4}-\d{4}$/;
    const validCvv = /^\d{3}$/;
    const validDate = /^\d{2}\/\d{2}$/;
    const validName = /^[A-Z][a-z]+\s[A-Z][a-z]+$/;

    const handlerClick = () => {
        // Erb Grwacqy Hamapatasxanume => Cankali Patker in;
        if (
            !valid.number.match(validNumber) &&
            !valid.cvv.match(validCvv) &&
            !valid.date.match(validDate) &&
            !valid.name.match(validName)
        ) {
            refOne.current.style.opacity = '1';
            refTwo.current.style.opacity = '1';
            refTree.current.style.opacity = '1';
            refFour.current.style.opacity = '1';
        }
        else {
            refOne.current.style.opacity = '0';
            refTwo.current.style.opacity = '0';
            refTree.current.style.opacity = '0';
            refFour.current.style.opacity = '0';
        }
    }
    
    return (
        <div className='cart' style={activeCard}>
            <button onClick={() => {
                value.setOpenCard(false);
            }}>
                <FiChevronLeft />
            </button>
            <div className="cartDetal" style={stylesCartDetal}>
                <div className="front">
                    <div className="aside">
                        <div className="nmSnm">{valid.name}</div>
                        <div className="thru">
                            <h5>
                                Valid <br />
                                Thrue
                            </h5>
                            {valid.date}
                        </div>
                        <div className="num">{valid.number}</div>
                    </div>
                </div>
                <div className="back">
                    <p>{valid.cvv}</p>
                </div>
            </div>
            <form>
                <AutoTabProvider>
                    <article>
                        <input placeholder='Number' type="text" maxLength={19} tabbable="false" value={valid.number} onClick={() => { setX(false) }} onChange={(e) => { handlerChange(e, 'number'); setX(false) }} />
                        <div className="x" ref={refOne}>X</div>
                    </article>
                    <article>
                        <input placeholder='CVV' type="text" maxLength={3} tabbable="false" value={valid.cvv} onClick={() => { setX(true) }} onChange={(e) => { handlerChange(e, 'cvv'); setX(true) }} />
                        <div className="x" ref={refTwo}>X</div>
                    </article>
                    <article>
                        <input placeholder='Card Date' type="text" maxLength={5} tabbable="false" value={valid.date} onClick={() => { setX(false) }} onChange={(e) => { handlerChange(e, 'date'); setX(false) }} />
                        <div className="x" ref={refTree}>X</div>
                    </article>
                    <article>
                        <input placeholder='Name Surname' type="text" tabbable="false" value={valid.name} onClick={() => { setX(false) }} onChange={(e) => { handlerChange(e, 'name'); setX(false) }} />
                        <div className="x" ref={refFour}>X</div>
                    </article>
                </AutoTabProvider>
            </form>
            <button onClick={handlerClick} className='formButton'>Accept</button>
        </div>
    )
}