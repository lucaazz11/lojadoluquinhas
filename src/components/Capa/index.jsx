import React from "react";
import './capa.css';
import banner from '../../assets/banner.jpg';
import bannerMobile from '../../assets/banner_mobile.jpg';

export default function Capa () {
    const isMobile = window.innerWidht <= 768;
    return (
        <section
             className='secao_capa'
             style={{
             backgroundImage: `url(${isMobile ? bannerMobile : banner})`,
             }}
             >

                <div className='texto'>
                    <h2>preview</h2>
                    <h1>VERÃO</h1>
                    <button className='btn'>comprar agora </button>
                </div>
             </section>
       
    );
}