import styled from 'styled-components';

const Container = styled.div`
  max-width: 1264px;
  margin-inline: auto;
  padding-inline: 36px;
  @media (max-width: 980px) { padding-inline: 25px; }
  @media (max-width: 760px) { padding-inline: 22px; }
  @media (max-width: 365px) { padding-inline: 16px; }
`;
export default Container;
