const WAVE_PATH =
  "M-40 12c5 0 5-7 10-7s5 14 10 14 5-14 10-14 5 14 10 14 5-14 10-14 5 14 10 14 5-14 10-14 5 14 10 14 5-14 10-14 5 14 10 14 5-7 10-7";

function WaveMark() {
  return (
    <svg viewBox="0 0 60 24" focusable="false">
      <path
        d={WAVE_PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProductPreview() {
  return (
    <section className="mpv" id="preview" data-surface="paper" aria-label="Sample Mocha interview review">
      <div className="mpv-inner">
        <figure className="mpv-tile">
          <div className="mpv-art">
            <img
              className="mpv-sphere"
              src="/mocha-preview/assets/mocha-sphere.svg"
              alt=""
              width={637}
              height={633}
              decoding="async"
            />
            <canvas className="mpv-orb" aria-hidden="true" />
            <div className="mpv-pill">
              <div className="mpv-wave" aria-hidden="true">
                <span className="mpv-wave-run">
                  <WaveMark />
                  <WaveMark />
                </span>
              </div>
              <span className="mpv-live">we ended up aligning the team</span>
            </div>
          </div>
        </figure>

        <article className="mpv-panel">
          <div className="mpv-review">
            <div className="mpv-g" data-step="0">
              <p className="mpv-label">Question</p>
              <h3 className="mpv-q">Tell me about a time you influenced a stakeholder who had more information than you.</h3>
            </div>

            <div className="mpv-g" data-step="1">
              <p className="mpv-label mpv-gap">Answer</p>
              <p className="mpv-a">
                Last spring I was staffing a pricing study. The director wanted another month of data before we recommended anything. I pulled the three stores that already matched the pilot, walked her through the margin gap, and <mark className="mpv-hl">we ended up aligning the team</mark> on a two-week test. The test beat the control by four points of margin.
              </p>
            </div>

            <hr className="mpv-rule" />

            <div className="mpv-g" data-step="2">
              <p className="mpv-label">Follow-up</p>
              <h4 className="mpv-fq">Who disagreed, and what did you say to them?</h4>
              <p className="mpv-note">The story changes voice at the decision. Interviewers score ownership on that sentence, not on the margin figure that follows it.</p>
            </div>
          </div>

          <div className="mpv-rubric mpv-g" data-step="3">
            <p className="mpv-label">Rubric · out of 10</p>
            <p className="mpv-score">
              <span className="mpv-num">6.9</span>
              <span className="mpv-over">overall</span>
            </p>
            <ul className="mpv-rows">
              <li className="mpv-row" style={{ ["--v" as string]: 7.6 }}>
                <span>Structure</span>
                <b>7.6</b>
                <i className="mpv-bar" />
              </li>
              <li className="mpv-row" style={{ ["--v" as string]: 8.1 }}>
                <span>Clarity</span>
                <b>8.1</b>
                <i className="mpv-bar" />
              </li>
              <li className="mpv-row" style={{ ["--v" as string]: 5.4 }}>
                <span>Ownership</span>
                <b>5.4</b>
                <i className="mpv-bar" />
              </li>
              <li className="mpv-row" style={{ ["--v" as string]: 6.8 }}>
                <span>Impact</span>
                <b>6.8</b>
                <i className="mpv-bar" />
              </li>
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
