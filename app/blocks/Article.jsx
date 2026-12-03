// Текст статті чи послуги з блоків scrape.mjs (content/pages.json → blocks): [{ t: 'h2'|'h3'|'p'|'li'|'img', x, alt? }].
// Toc — зміст із h2 (показується, коли розділів ≥ 3). Разом: <section className="b-art-wrap"><Toc blocks={b} /><Article blocks={b} /></section>
export function Article({ blocks = [] }) {
  const out = [];
  let list = null;
  blocks.forEach((b, i) => {
    if (b.t === 'li') {
      if (!list) { list = []; out.push(<ul key={`u${i}`} className="b-art__ul">{list}</ul>); }
      list.push(<li key={i}>{b.x}</li>);
      return;
    }
    list = null;
    if (b.t === 'h2') out.push(<h2 key={i} id={`s${i}`}>{b.x}</h2>);
    else if (b.t === 'h3') out.push(<h3 key={i}>{b.x}</h3>);
    else if (b.t === 'img') out.push(<img key={i} src={b.x} alt={b.alt || ''} loading="lazy" />);
    else out.push(<p key={i}>{b.x}</p>);
  });
  return <div className="b-art">{out}</div>;
}

export function Toc({ blocks = [], min = 3, title = 'Зміст' }) {
  const hs = blocks.map((b, i) => [b, i]).filter(([b]) => b.t === 'h2');
  if (hs.length < min) return null;
  return (
    <details className="b-toc" open>
      <summary>{title}</summary>
      <ol>{hs.map(([b, i]) => <li key={i}><a href={`#s${i}`}>{b.x}</a></li>)}</ol>
    </details>
  );
}

export default Article;
