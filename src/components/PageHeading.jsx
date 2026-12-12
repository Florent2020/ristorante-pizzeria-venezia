import styled from 'styled-components';
import Container from './Container';
import Eyebrow from './Eyebrow';

const Banner = styled.section`
  padding-block: clamp(40px, 7vw, 90px);
  border-bottom: 1px solid var(--rule);
  background: rgb(33, 19, 14);
  h1 { margin-top: 12px; font-size: clamp(3.2rem, 7vw, 6rem); }
`;
export default function PageHeading({ label, children }) {
  return <Banner><Container><Eyebrow>{label}</Eyebrow><h1>{children}</h1></Container></Banner>;
}
