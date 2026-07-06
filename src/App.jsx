import { useState } from "react";
import "./App.css";
import Wolf from "./components/Wolf";
import { Canvas } from "@react-three/fiber";
function App() {
  const categories = [
    {
      title: "TOMORROWLAND",
      image: "/tomorrowland.png",
    },
    {
      title: "NAVY PIER",
      image: "/navy-pier.png",
    },
    {
      title: "MSI CHICAGO",
      image: "/msi-chicago.png",
    },
    {
      title: "THIS WAS LOUISE'S PHONE",
      image: "/phone.png",
    },
    {
      title: "KIKK FESTIVAL 2018",
      image: "/kikk.png",
    },
    {
      title: "ROYAL OPERA OF WALLONIA",
      image: "/opera.png",
    },
  ];
  const [hovered, setHovered] = useState(null);
  return (
    <>
      <main>
        {/* Wolf Section */}
        <section className="canvas">
          <Canvas id="canvas-elem">
            <Wolf />
          </Canvas>
        </section>

        {/* Section 1 */}
        <section id="section1">
          <nav className="nav-elem">
            <div className="nav-elem">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="grey"
                viewBox="-7 -8 401.23099 116.838"
              >
                <path d="M 0 0.98386 L 13.4 0.98386 L 26 30 L 38 0.98386 L 51.4 0.98386 L 64 30 L 76 0.98386 L 89.4 0.98386 L 70.4 47.9216 L 57 47.9216 L 44.7 18 L 32.4 47.9216 L 19 47.9216 Z"></path>

                <path
                  transform="translate(42, 0)"
                  d="M99.8921,24.4527C99.8921,9.84386,90.8292,.17226,75.2734,.17226s-24.6186,9.6716-24.6186,24.28044,9.0629,24.2805,24.6186,24.2805,24.6187-9.6716,24.6187-24.2805Zm-13.4591,0c0,7.8455-4.2609,13.5944-11.1596,13.5944s-11.1595-5.7489-11.1595-13.5944,4.2609-13.5943,11.1595-13.5943,11.1596,5.7488,11.1596,13.5943Z"
                ></path>

                <path d="M 145 0.98386 H 158.4 V 35.2064 H 180 V 47.9216 H 145 Z"></path>

                <path d="M 184 0.98386 H 219 V 13.69906 H 197.4 V 21.3046 H 209 V 30.638 H 197.4 V 47.9216 H 184 Z"></path>
              </svg>
            </div>
          </nav>
        </section>

        {/* Section 2 */}
        <section id="section2">
          <div className="preview">
            <img
              src={hovered?.image || null}
              alt=""
              className={hovered ? "show" : ""}
            />
          </div>

          <div className="titles">
            {categories.map((category) => (
              <div
                className="title"
                key={category.title}
                onMouseEnter={() => setHovered(category)}
                onMouseLeave={() => setHovered(null)}
              >
                <h1>{category.title}</h1>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3 */}
        <section id="section3"></section>
      </main>
    </>
  );
}

export default App;
