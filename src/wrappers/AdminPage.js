import styled from 'styled-components';

const Wrapper = styled.section`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2rem;

  /* Stats section at the top */
  .admin-stats {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;
    width: 100%;

    /* Tablet and up - 2 columns */
    @media (min-width: 768px) {
      grid-template-columns: 1fr 1fr;
    }
  }

  /* Users section */
  .admin-users {
    width: 100%;
    background: var(--background-secondary-color);
    border-radius: var(--border-radius);
    padding: 2rem;
    box-shadow: var(--shadow-1);

    h2 {
      margin: 0 0 1.5rem 0;
      color: var(--text-color);
      font-size: 1.5rem;
      text-transform: capitalize;
      letter-spacing: var(--letter-spacing);
    }

    .users-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 1rem;

      li {
        padding: 1rem;
        background: var(--background-color);
        border-radius: var(--border-radius);
        border-left: 4px solid var(--primary-500);
        transition: var(--transition);
        font-size: 0.95rem;
        color: var(--text-color);

        &:hover {
          background: var(--primary-100);
          transform: translateX(4px);
        }

        .user-name {
          font-weight: 600;
          color: var(--primary-500);
          display: block;
          margin-bottom: 0.25rem;
        }

        .user-info {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          font-size: 0.9rem;
          color: var(--grey-400);

          span {
            display: flex;
            align-items: center;

            &::before {
              content: '•';
              margin-right: 0.5rem;
            }

            &:first-child::before {
              content: '';
              margin-right: 0;
            }
          }
        }
      }

      .empty-users {
        text-align: center;
        padding: 2rem;
        color: var(--grey-400);
        font-style: italic;
      }
    }
  }

  /* Responsive design */
  @media (max-width: 767px) {
    gap: 1.5rem;

    .admin-stats {
      gap: 1.5rem;
    }

    .admin-users {
      padding: 1.5rem;

      h2 {
        font-size: 1.25rem;
      }
    }
  }
`;

export default Wrapper;
