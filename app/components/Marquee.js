export default function Marquee() {
  const items = [
    'Creative Design',
    'Web Development',
    'User Experience',
    'Brand Identity',
    'Mobile Apps',
  ];

  return (
    <section className="marqueeSection">
      <div className="marquee">
        <div className="marqueeInner">
          {[...items, ...items].map((item, i) => (
            <span key={i}>
              <span className="marqueeItem">{item}</span>
              <span className="marqueeSeparator"> ✦ </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
