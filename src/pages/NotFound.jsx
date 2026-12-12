import styled from 'styled-components';
import Container from '../components/Container';
import PageHeading from '../components/PageHeading';
import Button from '../components/Button';

const Content = styled(Container)`
  padding-block: 48px;
  p { color: var(--muted); margin-bottom: 18px; }
`;
export default function NotFound() {
  return (
    <>
      <PageHeading label="404">Seite nicht gefunden.</PageHeading>
      <Content as="section">
        <p>Diese Seite gibt es leider nicht. Besuchen Sie unsere Startseite oder sehen Sie sich die Speisekarte an.</p>
        <Button to="/">Zur Startseite</Button>
      </Content>
    </>
  );
}
