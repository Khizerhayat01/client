import styled from 'styled-components';

const Wrapper = styled.section`
  margin-top: 4rem;
  margin-left: 2rem;

  h2, h3 {
    text-transform: none;
  }

  h5 {
    font-weight: 700;
    margin-bottom: 1.5rem;
  }

  /* Jobs header section */
  .jobs-header {
    margin-bottom: 2rem;
    
    .jobs-count {
      font-size: 0.95rem;
      color: var(--text-color);
      
      strong {
        color: var(--primary-500);
        font-weight: 600;
      }
    }
  }

  /* Jobs grid */
  .jobs {
    display: grid;
    grid-template-columns: 1fr;
    row-gap: 2rem;
  }

  /* Loading state */
  .loading-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 4rem 2rem;
    
    .loading {
      width: 6rem;
      height: 6rem;
      border: 5px solid var(--grey-400);
      border-radius: 50%;
      border-top-color: var(--primary-500);
      animation: spinner 0.6s linear infinite;
      margin-bottom: 1rem;
    }
    
    p {
      color: var(--text-color);
      font-size: 1.1rem;
    }
  }

  /* Error state */
  .error-container {
    background: var(--red-light);
    border: 2px solid var(--red-dark);
    border-radius: var(--border-radius);
    padding: 2rem;
    text-align: center;
    
    .error-message {
      color: var(--red-dark);
      font-size: 1.1rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
    }
    
    .error-hint {
      color: var(--text-color);
      font-size: 0.95rem;
    }
  }

  /* Empty state */
  .empty-state {
    text-align: center;
    padding: 4rem 2rem;
    
    h3 {
      color: var(--text-color);
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
    }
    
    p {
      color: var(--grey-400);
      font-size: 1rem;
    }
  }

  /* Responsive design */
  @media (min-width: 1120px) {
    .jobs {
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
    }
  }

  /* Spinner animation */
  @keyframes spinner {
    to {
      transform: rotate(360deg);
    }
  }
`;

export default Wrapper;