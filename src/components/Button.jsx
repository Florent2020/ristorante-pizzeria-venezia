import { Link } from 'react-router-dom';
import styled, { css } from 'styled-components';

const buttonStyle = css`
  display: inline-flex; align-items: center; justify-content: center;
  min-height: 46px; border: 1px solid transparent; border-radius: 100px;
  padding: 10px 20px; text-decoration: none; line-height: 1.22;
  text-transform: uppercase; font-size: .8rem; font-weight: 730; letter-spacing: .09em;
  transition: background .16s ease, color .16s ease, border-color .16s ease;
  ${({ $secondary }) => $secondary ? css`
    background: transparent; color: var(--ink); border-color: rgb(143, 111, 97);
    &:hover { background: rgb(56, 36, 29); color: white; }
  ` : css`
    background: var(--coral); color: rgb(25, 11, 7);
    &:hover { background: rgb(251, 141, 119); }
  `}
  @media (max-width: 380px) { padding-inline: 13px; }
`;
const External = styled.a`${buttonStyle}`;
const Internal = styled(Link)`${buttonStyle}`;

export default function Button({ to, secondary = false, ...props }) {
  return to ? <Internal to={to} $secondary={secondary} {...props} /> : <External $secondary={secondary} {...props} />;
}
