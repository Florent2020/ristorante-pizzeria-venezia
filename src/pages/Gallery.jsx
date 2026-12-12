import { useRef, useState } from 'react';
import styled from 'styled-components';
import Container from '../components/Container';
import PageHeading from '../components/PageHeading';
import { assets, rooms } from '../data/restaurant';

const photos = [...rooms, { photo: 'venezia-team.jpg', caption: 'Bei uns im Venezia' }];
const Content = styled(Container)`
  padding-block: clamp(52px, 7vw, 100px) 75px;
  @media (max-width: 760px) { padding-block: 46px; }
`;
const Intro = styled.p`margin-bottom: 26px; color: var(--muted); max-width: 40ch; font-size: 1.14rem;`;
const Grid = styled.div`
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px;
  @media (max-width: 760px) { gap: 10px; }
  @media (max-width: 365px) { grid-template-columns: 1fr; }
`;
const Tile = styled.a`
  border-radius: 15px; overflow: hidden; background: var(--surface);
  border: 1px solid var(--rule); text-decoration: none;
  > img { aspect-ratio: 1.55; object-fit: cover; width: 100%; transition: transform .2s ease; }
  &:hover > img { transform: scale(1.02); }
  > span {
    display: flex; justify-content: space-between; align-items: center;
    position: relative; background: var(--surface); padding: 13px 17px; font-weight: 720;
  }
  > span > span { color: var(--accent); font-size: 1.25rem; }
  @media (max-width: 760px) {
    > img { aspect-ratio: 1.17; }
    > span { padding: 9px; font-size: .9rem; gap: 4px; }
  }
`;
const Lightbox = styled.dialog`
  width: min(92vw, 840px); max-height: 92vh; background: rgb(29, 18, 14);
  border: 0; border-radius: 15px; color: var(--ink); padding: 12px;
  &::backdrop { background: rgba(9, 25, 35, 0.851); }
  > img { width: 100%; max-height: 69vh; object-fit: contain; background: rgb(17, 11, 9); border-radius: 8px; }
  > p { text-align: center; font-weight: 700; padding: 8px; }
`;
const Toolbar = styled.div`
  display: flex; justify-content: flex-end; align-items: center; gap: 8px; margin-bottom: 8px;
  output { min-width: 3.6em; text-align: center; }
`;
const Control = styled.button`
  width: 44px; height: 44px; background: transparent; border: 1px solid var(--rule);
  border-radius: 50%; cursor: pointer; font-size: 1.5rem; line-height: 1;
`;

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const dialog = useRef(null);
  const opener = useRef(null);
  const closeButton = useRef(null);
  function open(event, nextIndex) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
    event.preventDefault();
    opener.current = event.currentTarget;
    setIndex(nextIndex);
    dialog.current.showModal();
    closeButton.current?.focus();
  }
  const close = () => dialog.current?.close();
  const step = delta => setIndex(current => (current + delta + photos.length) % photos.length);
  const onKeyDown = event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowRight' ? 1 : -1);
    }
  };
  const onBackdropClick = event => {
    if (event.target !== event.currentTarget) return;
    const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) close();
  };

  return (
    <>
      <PageHeading label="Einblick ins Venezia">Unsere Galerie.</PageHeading>
      <Content as="section">
        <Intro>Werfen Sie einen Blick in unser Restaurant, den Wintergarten und den Biergarten. Tippen Sie auf ein Bild, um es zu vergrößern.</Intro>
        <Grid>
          {photos.map(({ photo, caption }, i) => (
            <Tile href={assets + '/' + photo} key={photo} onClick={event => open(event, i)} aria-haspopup="dialog">
              <img src={assets + '/' + photo} alt="" width="550" height="470" />
              <span>{caption} <span aria-hidden="true">＋</span></span>
            </Tile>
          ))}
        </Grid>
        <Lightbox ref={dialog} aria-label="Fotoansicht" onKeyDown={onKeyDown} onClick={onBackdropClick} onClose={() => opener.current?.focus()}>
          <Toolbar>
            <Control type="button" aria-label="Vorheriges Bild" onClick={() => step(-1)}>‹</Control>
            <output>{index + 1} / {photos.length}</output>
            <Control type="button" aria-label="Nächstes Bild" onClick={() => step(1)}>›</Control>
            <Control type="button" ref={closeButton} aria-label="Fotoansicht schließen" onClick={close}>×</Control>
          </Toolbar>
          <img src={assets + '/' + photos[index].photo} alt={photos[index].caption} />
          <p>{photos[index].caption}</p>
        </Lightbox>
      </Content>
    </>
  );
}
