import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import Button from '../components/Button';
import Container from '../components/Container';
import Eyebrow from '../components/Eyebrow';
import { address, assets, phone, rooms } from '../data/restaurant';
import { featuredDishes } from '../data/menu';

const arrive = keyframes`from { transform: translateY(7px); } to { transform: translateY(0); }`;
const Hero = styled.section`
  min-height: min(max(560px, calc(100svh - 82px)), 790px); display: grid;
  align-items: center; position: relative; isolation: isolate; overflow: hidden; background: rgb(36, 21, 16);
  &::before {
    content: ''; position: absolute; inset: 0; z-index: -1;
    background: linear-gradient(90deg, rgba(13, 7, 5, 0.922), rgba(16, 9, 7, 0.639) 45%, rgba(16, 9, 7, 0.153) 78%), linear-gradient(0deg, rgba(14, 8, 6, 0.671), transparent 65%);
  }
  h1 { font-size: clamp(4rem, 7.25vw, 7rem); line-height: 1.02; margin: 15px 0 18px; }
  @media (max-width: 760px) {
    min-height: 585px;
    h1 { font-size: clamp(3.1rem, 13vw, 5rem); }
    &::before { background: linear-gradient(90deg, rgba(13, 7, 5, 0.890), rgba(16, 9, 7, 0.463)), linear-gradient(0deg, rgba(14, 8, 6, 0.753), transparent 62%); }
  }
`;
const HeroPhoto = styled.img`
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 42%; z-index: -2;
  @media (max-width: 760px) { object-position: 58% 44%; }
`;
const HeroContent = styled(Container)`
  width: 100%; padding-block: 79px 92px;
  @media (prefers-reduced-motion: no-preference) { animation: ${arrive} .55s ease-out both; }
  @media (max-width: 760px) { padding-block: 58px 77px; }
`;
const HeroDescription = styled.p`
  max-width: 47ch; color: rgb(241, 227, 218); font-size: 1.06rem;
  @media (max-width: 760px) { font-size: 1rem; }
`;
const HeroActions = styled.div`
  display: flex; gap: 10px; flex-wrap: wrap; margin-top: 26px;
`;
const HeroBook = styled(Button)`background: rgba(20, 14, 9, 0.400); border-color: rgb(214, 185, 169);`;
const NextLink = styled.a`
  position: absolute; bottom: 19px; left: 50%; transform: translateX(-50%); display: grid; place-items: center;
  width: 34px; height: 46px; border: 1px solid rgba(237, 213, 198, 0.522); border-radius: 100px;
  &::after { content: ''; width: 6px; height: 6px; border: solid white; border-width: 0 1px 1px 0; transform: translateY(-2px) rotate(45deg); }
`;
const TintedSection = styled.section`padding-block: clamp(52px, 7vw, 100px); background: rgb(26, 16, 13);`;
const SectionTitle = styled.div`
  text-align: center; max-width: 65ch; margin: 0 auto 32px;
  h2 { margin: 10px 0 11px; }
`;
const Description = styled.p`color: var(--muted);`;
const Plates = styled.div`
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px;
  @media (max-width: 990px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 380px) { gap: 9px; }
`;
const Plate = styled.article`
  border: 1px solid var(--rule); border-radius: 15px; overflow: hidden; background: rgb(30, 19, 15);
  figure { position: relative; overflow: hidden; }
  figure::after {
    content: ''; position: absolute; inset: 42% 0 0;
    background: linear-gradient(0deg, rgba(19, 11, 8, 0.659), transparent); pointer-events: none;
  }
  img { width: 100%; aspect-ratio: 1.37; object-fit: cover; }
  figure span, figure strong { position: absolute; z-index: 1; }
  figure span {
    top: 11px; left: 11px; color: rgb(33, 12, 5); background: rgb(237, 140, 120); border-radius: 24px;
    text-transform: uppercase; font-size: .72rem; letter-spacing: .09em; font-weight: 780; padding: 4px 9px;
  }
  figure strong { right: 12px; bottom: 9px; font: 700 1.43rem/1 var(--display); color: white; }
  > div { padding: 17px 15px 20px; }
  h3 { font-size: 1.45rem; letter-spacing: -.025em; margin-bottom: 7px; }
  p { color: var(--muted); font-size: .92rem; }
  @media (max-width: 760px) {
    > div { padding: 13px 11px 15px; }
    h3 { font-size: 1.22rem; }
    figure strong { font-size: 1.1rem; }
  }
  @media (max-width: 380px) { figure span { top: 7px; left: 7px; font-size: .6rem; padding: 3px 5px; } }
`;
const SectionAction = styled.div`
  display: flex; flex-direction: column; align-items: center; gap: 9px; margin-top: 26px; text-align: center;
  small { color: var(--muted); font-size: .92rem; }
`;
const Story = styled(Container)`
  padding-block: clamp(52px, 7vw, 100px); display: grid; grid-template-columns: 1fr .94fr;
  gap: clamp(20px, 7vw, 85px); align-items: center;
  figure { overflow: hidden; border-radius: 14px; }
  img { width: 100%; aspect-ratio: 1.36; object-fit: cover; object-position: 50% 41%; }
  h2 { margin: 9px 0 14px; }
  @media (max-width: 760px) {
    grid-template-columns: 1fr; gap: 21px;
    img { aspect-ratio: 1.57; }
  }
`;
const StoryText = styled(Description)`max-width: 46ch;`;
const Capacity = styled.dl`
  display: flex; gap: 25px; margin: 19px 0 21px;
  div { display: flex; flex-direction: column-reverse; }
  dd { color: var(--accent); font: 700 2rem/1.15 var(--display); margin-bottom: 3px; }
  dt { font-size: .9rem; color: var(--muted); }
`;
const ThreeColumns = styled.div`
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 17px;
  @media (max-width: 760px) { grid-template-columns: 1fr; }
`;
const RoomLink = styled(Link)`
  border: 1px solid var(--rule); border-radius: 12px; overflow: hidden;
  background: var(--surface); text-decoration: none;
  img { width: 100%; aspect-ratio: 1.45; object-fit: cover; }
  span { font: 650 1.58rem/1.1 var(--display); display: block; padding: 14px; }
  &:hover span { color: var(--accent); }
  @media (max-width: 760px) { img { aspect-ratio: 1.62; } }
`;
const Visit = styled(Container)`padding-block: clamp(52px, 7vw, 100px);`;
const Info = styled.article`
  padding: 22px; border: 1px solid var(--rule); border-radius: 12px; background: var(--surface);
  h3 { font-size: 1.55rem; margin-bottom: 8px; }
  p, address { color: var(--muted); }
  a { margin-top: 14px; }
`;

export default function Home() {
  return (
    <>
      <Hero>
        <HeroPhoto src={assets + '/venezia-evening.webp'} alt="Gedeckte Tische und Kamin im Wintergarten des Venezia" />
        <HeroContent>
          <Eyebrow $accent>Italienisches Restaurant · Bonfeld</Eyebrow>
          <h1>Ein Abend<br /><em>im Ristorante Venezia</em></h1>
          <HeroDescription>Italienische Küche und ein gedeckter Tisch: für ein Essen zu zweit, einen Abend mit Freunden oder eine Feier mit der Familie.</HeroDescription>
          <HeroActions>
            <Button to="/speisekarte/">Speisekarte ansehen</Button>
            <HeroBook secondary href={phone.href}>Tisch reservieren</HeroBook>
          </HeroActions>
        </HeroContent>
        <NextLink href="#spezialitaeten" aria-label="Zu den Spezialitäten" />
      </Hero>
      <TintedSection id="spezialitaeten">
        <Container>
          <SectionTitle>
            <Eyebrow $accent>Aus unserer Küche</Eyebrow>
            <h2>Ausgewählte <em>Gerichte</em></h2>
            <Description>Von der Vorspeise bis zum Dessert: eine kleine Auswahl aus unserer Karte.</Description>
          </SectionTitle>
          <Plates>
            {featuredDishes.map(({ photo, alt, category, price, name, description }) =>
              <Plate key={name}>
                <figure>
                  <img src={assets + '/' + photo} alt={alt + ', Serviervorschlag'} width="768" height="512" loading="lazy" />
                  <span>{category}</span><strong>{price} €</strong>
                </figure>
                <div><h3>{name}</h3><p>{description}</p></div>
              </Plate>
            )}
          </Plates>
          <SectionAction>
            <Button secondary to="/speisekarte/">Vollständige Speisekarte ansehen</Button>
            <small>Die Speisenfotos sind KI-generierte Serviervorschläge.</small>
          </SectionAction>
        </Container>
      </TintedSection>
      <Story as="section">
        <figure><img src={assets + '/venezia-dining.webp'} alt="Gedeckte Tische im Gastraum des Venezia" width="382" height="510" loading="lazy" /></figure>
        <div>
          <Eyebrow $accent>Über uns</Eyebrow><h2>Ein Tisch für <em>jeden Anlass</em></h2>
          <StoryText>Im Restaurant essen Sie in kleiner Runde. Der Wintergarten bietet Platz für Geburtstage und Familienfeiern, und bei schönem Wetter sitzen Sie im Biergarten im Freien.</StoryText>
          <Capacity>
            <div><dt>Plätze im Restaurant</dt><dd>35</dd></div>
            <div><dt>Plätze im Wintergarten</dt><dd>ca. 50</dd></div>
          </Capacity>
          <Button to="/ueber-uns/">Das Restaurant kennenlernen</Button>
        </div>
      </Story>
      <TintedSection>
        <Container>
          <SectionTitle><Eyebrow $accent>Ambiente</Eyebrow><h2>Ihr Platz <em>bei uns</em></h2></SectionTitle>
          <ThreeColumns>
            {rooms.map(({ photo, caption }) =>
              <RoomLink key={photo} to="/galerie/"><img src={assets + '/' + photo} alt="" loading="lazy" /><span>{caption}</span></RoomLink>
            )}
          </ThreeColumns>
        </Container>
      </TintedSection>
      <Visit as="section">
        <SectionTitle><Eyebrow $accent>Kontakt</Eyebrow><h2>Planen Sie <em>Ihren Besuch</em></h2></SectionTitle>
        <ThreeColumns>
          <Info><h3>Reservieren</h3><p>Rufen Sie uns für einen Tisch oder eine Feier an.</p><Button href={phone.href}>{phone.label}</Button></Info>
          <Info><h3>Öffnungszeiten</h3><p>Mo, Mi–Sa: 17:30–21:00<br />Sonn- und Feiertage: 12:00–14:00 und 17:30–21:00<br />Dienstag: Ruhetag</p></Info>
          <Info><h3>Anfahrt</h3><address>{address[0]}<br />{address[1]}</address><Button secondary to="/kontakt/">Kontakt &amp; Route</Button></Info>
        </ThreeColumns>
      </Visit>
    </>
  );
}
