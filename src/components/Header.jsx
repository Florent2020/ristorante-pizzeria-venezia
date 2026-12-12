import { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';
import { navigation, phone } from '../data/restaurant';
import Button from './Button';
import Container from './Container';
import Logo from './Logo';

const Bar = styled.header`
  position: sticky; top: 0; z-index: 5; background: rgb(13, 9, 8);
  border-bottom: 1px solid rgb(54, 34, 27);
`;
const Row = styled(Container)`
  display: flex; align-items: center; justify-content: space-between; min-height: 82px; gap: 24px;
  @media (max-width: 980px) { gap: 15px; }
  @media (max-width: 760px) { flex-wrap: wrap; min-height: 71px; padding-block: 10px; gap: 8px; }
`;
const Nav = styled.nav`
  display: flex; align-items: center; gap: clamp(15px, 2.5vw, 32px);
  @media (max-width: 990px) { gap: 13px; }
  @media (max-width: 760px) {
    display: ${({ $open }) => $open ? 'flex' : 'none'};
    width: 100%; flex-direction: column; align-items: stretch; gap: 0;
  }
`;
const NavItem = styled(NavLink)`
  color: var(--muted); text-transform: uppercase; letter-spacing: .13em;
  font-size: .78rem; font-weight: 680; text-decoration: none; position: relative;
  white-space: nowrap; padding-block: 8px;
  &:hover, &[aria-current='page'] { color: var(--accent); }
  &[aria-current='page']::after {
    content: ''; position: absolute; height: 2px; background: var(--accent);
    left: 0; right: 0; bottom: 2px;
  }
  @media (max-width: 760px) {
    padding: 10px; border-radius: 7px; font-size: .86rem;
    &[aria-current='page'] { background: rgb(43, 27, 22); }
    &[aria-current='page']::after { display: none; }
  }
`;
const Toggle = styled.button`
  display: none;
  @media (max-width: 760px) {
    display: flex; align-items: center; gap: 8px; padding: 6px 12px;
    background: none; cursor: pointer; min-height: 44px;
    border: 1px solid var(--rule); border-radius: 100px;
  }
`;
const Bars = styled.span`width: 13px; border-block: 2px solid currentColor; height: 9px;`;
const BookButton = styled(Button)`
  @media (max-width: 990px) { padding-inline: 12px; }
  @media (max-width: 760px) { display: none; }
`;

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);
  return (
    <Bar><Row>
      <Logo />
      <Toggle type="button" ref={toggle} aria-expanded={open} aria-controls="nav" onClick={() => setOpen(value => !value)}>
        Menü <Bars aria-hidden="true" />
      </Toggle>
      <Nav id="nav" aria-label="Hauptnavigation" $open={open}>
        {navigation.map(([path, label]) => <NavItem key={path} to={path === '/' ? path : path.slice(0, -1)} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavItem>)}
      </Nav>
      <BookButton href={phone.href}>Tisch reservieren</BookButton>
    </Row></Bar>
  );
}
