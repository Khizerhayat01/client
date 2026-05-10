import styled from 'styled-components';

const Wrapper = styled.section`
  display: grid;
  grid-template-columns: 1fr;
  row-gap: 2rem;
  width: 100%;
  padding: 0;
  margin: 0;

  /* Tablet and up */
  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
    column-gap: 1.5rem;
  }

  /* Desktop and up */
  @media (min-width: 1120px) {
    grid-template-columns: 1fr 1fr 1fr;
    column-gap: 1.5rem;
  }
`;

export default Wrapper;