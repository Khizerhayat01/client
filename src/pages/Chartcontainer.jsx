import React, { useState } from 'react'
import styled from 'styled-components'
import BarChart from './BarChart'
import AreaChart from './AreaChart'

const ChartWrapper = styled.section`
  background: var(--background-secondary-color);
  border-radius: var(--border-radius);
  padding: 2rem;
  margin: 0;
  box-shadow: var(--shadow-1);
  width: 100%;

  h2 {
    text-align: center;
    margin: 0 0 2rem 0;
    color: var(--text-color);
    font-size: 1.75rem;
    text-transform: capitalize;
  }
`

const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;

  .chart-btn {
    cursor: pointer;
    color: var(--white);
    background: var(--primary-500);
    border: transparent;
    border-radius: var(--border-radius);
    letter-spacing: var(--letter-spacing);
    padding: 0.75rem 1.5rem;
    box-shadow: var(--shadow-1);
    transition: var(--transition);
    text-transform: capitalize;
    font-size: 1rem;
    font-weight: 500;

    &:hover {
      background: var(--primary-700);
      box-shadow: var(--shadow-3);
      transform: translateY(-2px);
    }

    &:active {
      transform: translateY(0);
    }
  }
`

function Chartcontainer({ data = [] }) {
  const [showBarChart, setShowBarChart] = useState(false)

  if (!data.length) {
    return null
  }

  return (
    <ChartWrapper>
      <h2>Monthly Applications</h2>
      <ButtonContainer>
        <button
          className='chart-btn'
          onClick={() => setShowBarChart(!showBarChart)}
        >
          {showBarChart ? 'Show Area Chart' : 'Show Bar Chart'}
        </button>
      </ButtonContainer>
      {showBarChart ? <BarChart data={data} /> : <AreaChart data={data} />}
    </ChartWrapper>
  )
}

export default Chartcontainer