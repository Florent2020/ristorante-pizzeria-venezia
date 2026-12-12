import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { officialSite, phone } from '../data/restaurant';
import Container from './Container';
import Logo from './Logo';

const Bottom = styled.footer`background: rgb(13, 9, 8); border-top: 1px solid var(--rule);`;
const Row = styled(Container)`
  display: flex; justify-content: space-between; align-items: center;
  min-height: 124px; gap: 18px; padding-block: 18px;
  p { color: var(--muted); margin-top: 5px; }
  @media (max-width: 760px) {
    flex-direction: column; align-items: flex-start; min-height: 0;
    p { font-size: .92rem; }
  }
`;
const Links = styled.div`display: flex; gap: 15px 20px; flex-wrap: wrap; color: var(--muted);`;

export default function Footer() {
  return (
    <Bottom><Row>
      <div><Logo compact /><p>Herbststraße 4 · Bad Rappenau-Bonfeld</p></div>
      <Links>
        <a href={phone.href}>{phone.label}</a>
        <Link to="/kontakt/">Öffnungszeiten</Link>
        <a href={officialSite + '/impressum-1/'}>Impressum</a>
      </Links>
    </Row></Bottom>
  );
}
