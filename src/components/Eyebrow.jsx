import styled from 'styled-components';

const Eyebrow = styled.p`
  font-size: .83rem; font-weight: 720; letter-spacing: .15em;
  text-transform: uppercase; line-height: 1.4;
  color: ${({ $accent }) => $accent ? 'var(--accent)' : 'inherit'};
`;
export default Eyebrow;
