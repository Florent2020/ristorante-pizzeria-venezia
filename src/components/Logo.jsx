import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { assets } from '../data/restaurant';

const Plaque = styled(Link)`
  display: inline-block; flex: none; background: rgb(255, 249, 242);
  border-radius: 4px; padding: 7px 10px;
  img { width: ${({ $compact }) => $compact ? '137px' : '154px'}; }
  @media (max-width: 990px) { img { width: 137px; } }
`;
export default function Logo({ compact }) {
  return (
    <Plaque to="/" $compact={compact} aria-label="Venezia – Startseite">
      <img src={assets + '/logo.png'} width="384" height="98" alt="Ristorante Pizzeria Venezia" />
    </Plaque>
  );
}
