import { useState } from 'react';
import styled from 'styled-components';
import Button from '../components/Button';
import Container from '../components/Container';
import PageHeading from '../components/PageHeading';
import { categories, dishes } from '../data/menu';
import { menuPdf } from '../data/restaurant';

const Content = styled(Container)`
  padding-block: clamp(52px, 7vw, 100px) 75px;
  @media (max-width: 760px) { padding-block: 46px; }
`;
const Intro = styled.div`
  display: flex; align-items: flex-end; justify-content: space-between; gap: 18px; margin-bottom: 26px;
  p { color: var(--muted); font-size: 1.14rem; max-width: 40ch; }
  @media (max-width: 760px) { align-items: flex-start; flex-direction: column; }
`;
const Filters = styled.div`display: flex; gap: 7px; flex-wrap: wrap; margin-bottom: 12px;`;
const Filter = styled.button`
  padding: 8px 16px; border-radius: 100px; background: var(--surface); border: 1px solid var(--rule);
  cursor: pointer; min-height: 44px; font-weight: 650;
  &[aria-pressed='true'] { background: var(--coral); color: rgb(25, 11, 7); border-color: var(--coral); }
`;
const Grid = styled.div`
  display: grid; grid-template-columns: 1fr 1fr; gap: 0 30px;
  @media (max-width: 760px) { grid-template-columns: 1fr; }
`;
const Dish = styled.article`
  display: grid; grid-template-columns: 1fr auto; gap: 7px 12px;
  border-top: 1px solid var(--rule); padding: 18px 0; align-items: baseline;
  h3 { font-size: 1.5rem; line-height: 1.1; letter-spacing: -.04em; }
  p { grid-column: 1 / -1; color: var(--muted); }
  strong { color: var(--accent); white-space: nowrap; }
`;

export default function Menu() {
  const [category, setCategory] = useState('antipasti');
  return (
    <>
      <PageHeading label="Buon appetito">Die Speisekarte.</PageHeading>
      <Content as="section">
        <Intro>
          <p>Eine Auswahl aus unserer Küche. Die vollständige Karte enthält weitere Gerichte, Allergene und Zusatzstoffe.</p>
          <Button secondary href={menuPdf} target="_blank" rel="noopener">Vollständige Karte (PDF)</Button>
        </Intro>
        <Filters role="group" aria-label="Gerichte filtern">
          {categories.map(([id, label]) => <Filter key={id} type="button" aria-pressed={id === category} onClick={() => setCategory(id)}>{label}</Filter>)}
        </Filters>
        <Grid aria-live="polite">
          {dishes[category].map(([name, price, description]) => <Dish key={name}>
            <h3>{name}</h3><strong>{price} €</strong><p>{description}</p>
          </Dish>)}
        </Grid>
      </Content>
    </>
  );
}
