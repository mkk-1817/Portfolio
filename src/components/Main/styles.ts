import styled from "styled-components";

export const Container = styled.main`
  width: min(100% - 6rem, 118rem);
  margin-inline: auto;
  &:focus { outline: none; }
  section[id] { scroll-margin-top: 10rem; }
  @media (max-width: 600px) { width: min(100% - 3.2rem, 118rem); }
`;
