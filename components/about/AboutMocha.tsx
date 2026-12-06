export function AboutMocha() {
  return (
    <section className="ma" id="about" aria-labelledby="ma-title">
      <div className="ma-wrap">
        <div className="ma-frame">
          <img className="ma-plate" src="/mocha-about/assets/plate.jpg" alt="" width={1254} height={1254} decoding="async" />

          <div className="ma-hands" aria-hidden="true">
            <img className="ma-hands-final" src="/mocha-about/assets/hands-final.png" alt="" width={1220} height={600} decoding="async" />
            <canvas className="ma-pixels" />
          </div>

          <h1 className="ma-title" id="ma-title">
            About <a href="/" aria-label="Mocha home">Mocha</a>
          </h1>
        </div>

        <div className="ma-note">
          <img className="ma-ef" src="/mocha-about/assets/entrepreneurs-first.png" alt="Entrepreneurs First" width={135} height={135} />
          <div className="ma-copy">
            <p className="ma-quote">
              <span className="ma-l">I started building Mocha in the cafés of New York City over summer break.</span>{" "}
              <span className="ma-l">I wanted to help students practice for interviews and get specific feedback</span>{" "}
              <span className="ma-l">on their answers.</span>
            </p>
            <p className="ma-by">
              <a href="https://barneyjsmith.com" rel="noopener noreferrer" target="_blank">Barney J. Smith</a>
              {" • Founder of Mocha"}
              <br />
              Incoming Founder in Residence, Entrepreneurs First
            </p>
            <p className="ma-nv">
              <img src="/mocha-about/assets/nvidia-mark.png" alt="" width={44} height={30} />
              Part of the NVIDIA Developer Program
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
