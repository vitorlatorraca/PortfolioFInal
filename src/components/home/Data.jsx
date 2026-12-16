const Data = () => {
  return (
    <div className="landing">
      <div className="landing__grid" aria-hidden="true" />

      <div className="landing__marks" aria-hidden="true">
        <span className="landing__mark landing__mark--rule-l" />
        <span className="landing__mark landing__mark--square" />
        <span className="landing__mark landing__mark--bar" />
        <span className="landing__mark landing__mark--rule-r" />
        <span className="landing__mark landing__mark--corner" />
      </div>

      <div className="landing__center">
        <p className="landing__eyebrow">Toronto, Canada · Polytarp Products</p>

        <h1 className="landing__title">
          I&apos;m{' '}
          <span className="landing__name">Vitor Latorraca</span>
          {' '}— IT Business Systems Analyst.
        </h1>

        <p className="landing__lede">
          I build Power BI dashboards and business systems at Polytarp
          Products — and ship products like{' '}
          <a href="#tribuna">Tribuna Brasileira</a> and Kinton Loyalty.
        </p>

        <a href="#about" className="landing__about-btn">
          <span className="landing__about-avatar" aria-hidden="true">
            VL
          </span>
          About Vitor
        </a>
      </div>

      <a href="#portfolio" className="landing__scroll">
        Selected work <span aria-hidden="true">↓</span>
      </a>
    </div>
  );
};

export default Data;
