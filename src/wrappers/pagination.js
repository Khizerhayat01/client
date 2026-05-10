import styled from 'styled-components';

const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  margin: 2rem 0;
  padding: 2rem 1rem;

  .pagination-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
  }

  /* Navigation Buttons (Previous/Next) */
  .pagination-btn {
    background: var(--primary-500);
    color: white;
    border: none;
    padding: 0.6rem 0.8rem;
    border-radius: var(--border-radius);
    cursor: pointer;
    font-size: 1.1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: var(--transition);
    min-width: 42px;
    min-height: 42px;

    &:hover {
      background: var(--primary-700);
      transform: scale(1.05);
    }

    &:disabled {
      background: var(--gray-300);
      cursor: not-allowed;
      transform: scale(1);
    }
  }

  /* Page Number Buttons */
  .page-number-btn {
    background: var(--gray-100);
    color: var(--text-primary-color);
    border: 2px solid transparent;
    padding: 0.6rem 0.8rem;
    border-radius: var(--border-radius);
    cursor: pointer;
    font-size: 1rem;
    font-weight: 500;
    min-width: 42px;
    min-height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: var(--transition);

    &:hover {
      background: var(--primary-500);
      color: white;
      border-color: var(--primary-500);
    }

    &.active {
      background: var(--primary-500);
      color: white;
      border-color: var(--primary-500);
      font-weight: 600;
    }
  }

  /* Ellipsis */
  .ellipsis {
    color: var(--text-secondary-color);
    padding: 0.6rem 0.4rem;
    cursor: default;
    font-weight: 600;
  }

  /* Responsive Design */
  @media (max-width: 768px) {
    gap: 0.25rem;

    .pagination-btn,
    .page-number-btn {
      padding: 0.5rem 0.6rem;
      min-width: 36px;
      min-height: 36px;
      font-size: 0.9rem;
    }
  }
`;

export default Wrapper;
