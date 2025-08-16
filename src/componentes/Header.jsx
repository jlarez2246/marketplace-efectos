import { useEffect, useRef } from "react";
import videoFile from "../assets/8177802-hd_1366_720_25fps.mp4";
import vino from "../assets/580b585b2edbce24c47b277a.png";
import VanillaTilt from "vanilla-tilt";

export default function Header() {
  const cardRef = useRef(null);

  useEffect(() => {
    if (cardRef.current) {
      VanillaTilt.init(cardRef.current, {
        max: 25,
        speed: 400,
        glare: true,
        "max-glare": 0.4,
        scale: 1.05,
        reverse: true,
      });
    }

    const elements = document.querySelectorAll(
      ".vinoo h2, .vinoo h4, .vinoo p, .vinoo button"
    );
    const img = document.querySelector(".vinoo img");

    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e) => {
      mouseX = (window.innerWidth / 2 - e.pageX) / 30;
      mouseY = (window.innerHeight / 2 - e.pageY) / 30;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      elements.forEach((el, i) => {
        const depth = 10 + i * 5;
        const delay = i * 0.05; // retraso por elemento
        const offsetX = mouseX * (1 - delay);
        const offsetY = mouseY * (1 - delay);

        el.style.transform = `translateZ(${depth}px) rotateX(${offsetY}deg) rotateY(${-offsetX}deg)`;
        el.style.textShadow = `${offsetX * 2 + 30}px ${offsetY * 2 + 2}px 10px rgba(0,0,0,0.8)`;
      });

      if (img) {
        img.style.transform = `translateZ(50px) rotate(-25deg) rotateX(${mouseY}deg) rotateY(${-mouseX}deg)`;
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <header className="relative w-full h-screen overflow-hidden">
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
      >
        <source src={videoFile} type="video/mp4" />
        Tu navegador no soporta video.
      </video>

      <div className="relative w-[80%] mx-auto h-screen flex justify-between items-center">
        <div className="text-white w-[700px]">
          <p className="text-2xl">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus,
            beatae maxime qui autem repudiandae tempore!
          </p>
          <h1 className="text-6xl mt-2 mb-4">Lorem ipsum dolor sit amet.</h1>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod,
          dolorum esse! Quasi cupiditate cum molestiae consequatur tempore, quo
          perferendis necessitatibus sequi, ab, voluptate modi dolorum corrupti?
          Natus, iste. Ratione, dolore.
          <p className="text-sm">
            Lorem ipsum, dolor sit amet consectetur adipisicing.
          </p>
          <button className="px-6 py-2 bg-amber-600 rounded-lg mt-4 border border-white">
            Lorem, ipsum.
          </button>
        </div>

        <div
          ref={cardRef}
          className="vinoo w-[280px] rounded-xl p-4 relative bg-black/40 backdrop-blur-md text-white shadow-2xl"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-white/20 to-transparent opacity-20 pointer-events-none"></div>

          <h2 className="text-2xl mb-2">Nombre de Vino</h2>
          <p className="border border-white p-1 py-0 rounded-lg w-fit">Vino premium</p>
          <h4 className="text-4xl mt-2 font-semibold">USD 100</h4>
          <p className="text-xl mt-2 mb-4">nombre de bodega</p>
          <p>disponibilidad 3/4</p>

          <div className="w-full h-8 relative border border-white rounded-lg overflow-hidden">
            <div className="absolute w-[75%] h-full left-0 top-0 text-right bg-red-950">75%</div>
          </div>

          <div className="relative h-32 flex justify-center" style={{ transformStyle: "preserve-3d" }}>
            <img src={vino} alt="vino" className="absolute bottom-0 h-40 drop-shadow-2xl" />
          </div>

          <div className="flex justify-center">
            <button className="w-fit px-6 py-1 bg-amber-600 rounded-lg mt-4 border border-white">
              Comprar ahora
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
