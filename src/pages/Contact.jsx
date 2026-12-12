import styled from 'styled-components';
import Button from '../components/Button';
import Container from '../components/Container';
import Eyebrow from '../components/Eyebrow';
import PageHeading from '../components/PageHeading';
import { address, directions, email, officialSite, phone } from '../data/restaurant';

const Content = styled(Container)`
  padding-block: clamp(52px, 7vw, 100px) 75px;
  @media (max-width: 760px) { padding-block: 46px; }
`;
const Grid = styled.div`
  display: grid; grid-template-columns: 1.05fr 1fr; gap: 16px;
  @media (max-width: 760px) { grid-template-columns: 1fr; }
`;
const Card = styled.article`
  min-width: 0; padding: clamp(20px, 4vw, 40px); border-radius: 16px; border: 1px solid var(--rule);
  background: ${({ $highlight }) => $highlight ? 'rgb(38, 24, 17)' : 'var(--surface)'};
  h2 { font-size: clamp(2rem, 3.5vw, 3.3rem); margin-top: 7px; }
`;
const Description = styled.p`margin: 13px 0 19px; color: var(--muted); max-width: 47ch;`;
const TextLink = styled.a`display: inline-block; margin-top: 16px; overflow-wrap: anywhere; text-underline-offset: 4px;`;
const Directions = styled(Card)`
  grid-column: 1 / -1; display: flex; align-items: center; justify-content: space-between; gap: 18px;
  address { margin-top: 10px; }
  @media (max-width: 760px) { grid-column: auto; align-items: flex-start; flex-direction: column; }
`;
const Schedule = styled.dl`
  margin-top: 16px;
  > div { display: grid; grid-template-columns: 1fr auto; gap: 8px; border-bottom: 1px solid var(--rule); padding: 9px 0; }
  dd { text-align: right; }
`;

export default function Contact() {
  return (
    <>
      <PageHeading label="Reservierung · Anfahrt">Bis bald<br />im Venezia.</PageHeading>
      <Content as="section">
        <Grid>
          <Card $highlight>
            <Eyebrow $accent>Tisch reservieren</Eyebrow><h2>Rufen Sie uns an.</h2>
            <Description>Für Tischreservierungen und größere Gruppen erreichen Sie uns telefonisch. Fragen beantworten wir auch per E-Mail.</Description>
            <div><Button href={phone.href}>{phone.label}</Button></div>
            <TextLink href={'mailto:' + email}>{email}</TextLink>
          </Card>
          <Card>
            <Eyebrow $accent>Öffnungszeiten</Eyebrow><h2>Wann wir da sind</h2>
            <Schedule>
              <div><dt>Mo, Mi, Do, Fr &amp; Sa</dt><dd>17:30–21:00</dd></div>
              <div><dt>Sonn- und Feiertage</dt><dd>12:00–14:00<br />17:30–21:00</dd></div>
              <div><dt>Dienstag</dt><dd>Ruhetag</dd></div>
            </Schedule>
            <TextLink href={officialSite + '/aktuelles/'}>Aktuelle Hinweise</TextLink>
          </Card>
          <Directions $highlight>
            <div>
              <Eyebrow $accent>So finden Sie uns</Eyebrow><h2>Mitten in Bonfeld</h2>
              <address>{address[0]}<br />{address[1]}</address>
            </div>
            <Button secondary href={directions}>Route planen</Button>
          </Directions>
        </Grid>
      </Content>
    </>
  );
}
