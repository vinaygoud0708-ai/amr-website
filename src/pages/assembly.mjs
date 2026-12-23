import { news } from '../../content/news.mjs';
import { role, sessions } from '../../content/leader.mjs';
import { t, picture } from '../helpers.mjs';
import { pageHead, newsItem } from '../layout.mjs';
import { pick, card } from '../video-ui.mjs';

const byUrl = new Map(news.map((n) => [n.url, n]));
const findNews = (url) => {
  if (!byUrl.has(url)) throw new Error(`News link not in content/news.mjs: ${url}`);
  return byUrl.get(url);
};

const session = (s, i) => {
  const list = pick(s.videos);
  const wide = list.filter((v) => !v.short), tall = list.filter((v) => v.short);
  return `
<section class="session" aria-labelledby="session-${i}">
  <div class="session-head">
    <h2 id="session-${i}">${t(s.name)}</h2>
    <p class="session-when">${t(s.when)}</p>
    <p>${t(s.text)}</p>
    ${s.news.length ? `<ul class="news news-compact">${s.news.map((u) => newsItem(findNews(u))).join('')}</ul>` : ''}
  </div>
  <div class="session-videos">
    ${wide.length ? `<ul class="vgrid">${wide.map(card).join('')}</ul>` : ''}
    ${tall.length ? `<ul class="vgrid vgrid-short">${tall.map(card).join('')}</ul>` : ''}
  </div>
</section>`;
};

const body = `
${pageHead(['In the Assembly', 'అసెంబ్లీలో'], ['As the BJP’s floor leader he speaks for the party in the Telangana Legislative Assembly. His speeches and the issues he raised, session by session.', 'బీజేపీ పక్ష నేతగా తెలంగాణ శాసనసభలో పార్టీ తరఫున మాట్లాడుతున్నారు. ప్రతి సమావేశంలో ఆయన ప్రసంగాలు, లేవనెత్తిన అంశాలు.'], { dark: true })}
<div class="wrap">
  <div class="role-card">
    ${picture({ name: 'office', widths: [640, 1000, 1500], jpg: 1000, ratio: [1500, 1008], sizes: '(max-width: 767px) 92vw, 40vw', alt: ['Sri Alleti Maheshwar Reddy, BJP floor leader', 'బీజేపీ పక్ష నేత శ్రీ ఏలేటి మహేశ్వర్ రెడ్డి'] })}
    <div>
      <h2>${t(role)}</h2>
      <p>${t('Named leader of the BJP Legislature Party on 14 February 2024, after the party won eight seats in the 2023 election.', '2023 ఎన్నికల్లో బీజేపీ ఎనిమిది స్థానాలు గెలిచిన తర్వాత, 14 ఫిబ్రవరి 2024న బీజేపీ శాసనసభాపక్ష నేతగా నియమితులయ్యారు.')}</p>
      <p>${t('He leads the party’s questions in the House on farmers, land records, public money and the conduct of the House itself.', 'రైతులు, భూ రికార్డులు, ప్రజాధనం, సభా నిర్వహణపై సభలో పార్టీ ప్రశ్నలకు ఆయన నాయకత్వం వహిస్తున్నారు.')}</p>
    </div>
  </div>
  ${sessions.map(session).join('')}
</div>
`;

export default {
  file: 'assembly.html',
  title: ['In the Assembly', 'అసెంబ్లీలో'],
  description: 'Speeches and issues raised by Alleti Maheshwar Reddy as BJP floor leader in the Telangana Legislative Assembly, session by session.',
  body,
};
