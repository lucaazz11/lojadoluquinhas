import './Colecoes.css';

import verao from '../../assets/verao.jpg';
import scarpin from '../../assets/scarpins.jpg';
import bolsas from '../../assets/bolsas.jpg'; 

export default function Colecoes() {
    return (
        <section className='Colecoes'>
    <div className='titulos'>
        <h2>Coleções 2026</h2>
        <p>
            Tudo oque voce precisa para dominar a tendencia, exclusivo da MD Calçados.
        </p>
        <button className='btn'>Ver todas</button>
    </div>  

    <div className='grid-colecoes'>
        <div className='item'>
            <img src={verao} alt='colecao verao' />
            </div>
        <div className='item grande'>
            <img src ={bolsas} alt='bolsas' />
        </div> 
        <div className='item'>
            <img src={scarpin} alt='Scarpin' />
        </div>
    </div>
</section>
    
);
}
   
      