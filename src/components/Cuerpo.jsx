import React from "react";
import "../styles/Cuerpo.css";
import Tarjetitas from "./Tarjetitas";

function Cuerpo() {
  return (
    <main className="cuerpo">
      <h1>Bienvenido a nuestra tienda</h1>

      <div className="tarjetas-contenedor">
        <Tarjetitas
          img="/images/1.jpg"
          titulo="Gorro de navidad"
          precio="Valor: $110.000"
          descripcion="Este gorro es perfecto para adornarlo en tus paredes de la casa."
        />
        <Tarjetitas
          img="/images/2.jpg"
          titulo="Osos polares"
          precio="Valor: $150.000"
          descripcion="Una pequeña pareja de osos para tu sala. Es muy hermosa, ¿No crees?"
        />
        <Tarjetitas
          img="/images/3.jpg"
          titulo="Combo completo"
          precio="Valor: $210.000"
          descripcion="Un combo grande que puede mejorar el estilo de tu casa, no lo dudes!!"
        />
        <Tarjetitas
          img="/images/4.jpg"
          titulo="Pareja navideña"
          precio="Valor: $540.000"
          descripcion="Una hermosa pareja de abuelitos para adornar tu arbol y casa, no dudes en adquirir esto."
        />
        <Tarjetitas
          img="/images/5.jpg"
          titulo="Pareja de renos"
          precio="Valor: $432.000"
          descripcion="¿Quieres renos enamorados de mascota?.. Aqui tienes la solución"
        />
        <Tarjetitas
          img="/images/6.jpeg"
          titulo="Puerton"
          precio="Valor: $60.000"
          descripcion="Si no quieres una puerta básica, no dudes en comprar esta decoración"
        />
        <Tarjetitas
          img="/images/7.jpg"
          titulo="Papa Noel"
          precio="Valor: $100.000"
          descripcion="Un hermoso santa claus que puede adornar en donde mas gustes, no dejes tu casa vacia"
        />
        <Tarjetitas
          img="/images/8.jpeg"
          titulo="Torre de muñecos"
          precio="Valor: $1.000.000"
          descripcion="Esta mini torre te hara demostrar que tu casa siempre tendra un estilo navideños"
        />
      </div>

      <section className="info-tienda">
        <h2>Sobre Nuestra Tienda</h2>
        <p>
          Somos una tienda especializada en artículos de alta calidad, ofreciendo
          productos únicos y un servicio excepcional para todos nuestros clientes,
          decoramos dependiendo de las solicitudes de nuestros clientes. Nuestras obras
          creadas son ideas de ustedes mismos.
        </p>

        <h3>Materiales Usados y/o requeridos</h3>
        <ul>
          <li>Madera de alta resistencia</li>
          <li>Acero inoxidable</li>
          <li>Vidrio templado</li>
          <li>Plásticos reciclados</li>
          <li>Algodón saludable</li>
        </ul>
      </section>
    </main>
  );
}

export default Cuerpo;
