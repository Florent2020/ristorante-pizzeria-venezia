import styled from 'styled-components';
import Button from '../components/Button';
import Container from '../components/Container';
import Eyebrow from '../components/Eyebrow';
import PageHeading from '../components/PageHeading';
import { assets, phone, rooms } from '../data/restaurant';

const Intro = styled(Container)`padding-block: clamp(52px, 7vw, 100px);`;
const Feature = styled.div`
  display: grid; grid-template-columns: 1fr 1fr; align-items: stretch;
  border: 1px solid var(--rule); border-radius: 20px; overflow: hidden; background: var(--surface);
  > img { width: 100%; height: 100%; max-height: 500px; min-height: 300px; object-fit: cover; }
  > div { align-self: center; padding: clamp(25px, 5vw, 65px); }
  h2 { font-size: clamp(2.15rem, 4.65vw, 4.15rem); margin-top: 7px; }
  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    > img { min-height: 0; max-height: none; height: auto; aspect-ratio: 1.5; }
    > div { padding: 23px; }
  }
`;
const Description = styled.p`margin: 13px 0 19px; color: var(--muted); max-width: 47ch;`;
const RoomGrid = styled(Container)`
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 15px; padding-bottom: 75px;
  @media (max-width: 760px) { grid-template-columns: 1fr; padding-block: 46px; }
`;
const Room = styled.article`
  border-radius: 16px; overflow: hidden; background: var(--surface);
  img { width: 100%; aspect-ratio: 1.5; object-fit: cover; }
  > div { padding: 20px; }
  h3 { font-size: 1.75rem; margin-bottom: 8px; }
`;
const RoomCapacity = styled(Eyebrow)`margin-bottom: 9px; letter-spacing: .08em;`;
const Ribbon = styled.section`background: var(--surface); color: white;`;
const RibbonContent = styled(Container)`
  display: flex; flex-wrap: wrap; justify-content: center; align-items: center;
  min-height: 66px; gap: 8px 28px; padding-block: 12px; font-weight: 700;
  a { text-underline-offset: 5px; }
  @media (max-width: 760px) { justify-content: flex-start; gap: 6px 15px; font-size: .9rem; }
`;

export default function About() {
  return (
    <>
      <PageHeading label="Ristorante Pizzeria Venezia">Schön, dass<br />Sie da sind.</PageHeading>
      <Intro as="section">
        <Feature>
          <img src={assets + '/venezia-team.jpg'} alt="Ein Mitarbeiter im Gastraum des Venezia" width="564" height="510" />
          <div>
            <Eyebrow $accent>Unser Restaurant</Eyebrow><h2>Italienische Küche in Bonfeld</h2>
            <Description>Im Venezia servieren wir italienische Klassiker, von Bruschetta und Pizza bis zu hausgemachten Ravioli. Dazu gibt es drei Bereiche mit ganz unterschiedlicher Atmosphäre.</Description>
            <Button secondary to="/galerie/">Fotos ansehen</Button>
          </div>
        </Feature>
      </Intro>
      <RoomGrid as="section" aria-label="Unsere Räume">
        {rooms.map(({ photo, caption, capacity, description }) => <Room key={caption}>
          <img src={assets + '/' + photo} alt={caption + ' im Venezia'} width="400" height="400" loading="lazy" />
          <div><RoomCapacity $accent>{capacity}</RoomCapacity><h3>{caption}</h3><p>{description}</p></div>
        </Room>)}
      </RoomGrid>
      <Ribbon><RibbonContent>Planen Sie eine Feier? <a href={phone.href}>Sprechen Sie mit uns: {phone.label}</a></RibbonContent></Ribbon>
    </>
  );
}
