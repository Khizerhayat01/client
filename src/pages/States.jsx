import React from 'react'
import { FaBug, FaSuitcaseRolling, FaUserCircle } from 'react-icons/fa'
import Wrapper from '../wrappers/StateContainer'
import StatItem from '../component/StatItem'

const State = ({ defaultState = {} }) => {
  const state = [
    {
      title: 'Pending Application',
      count: defaultState.pending || 0,
      icon: <FaSuitcaseRolling />,
      color: '#e9b949',
      bcg: '#fcefc7',
    },
    {
      title: 'Interview Scheduled',
      count: defaultState.interview || 0,
      icon: <FaUserCircle />,
      color: '#647acb',
      bcg: '#e0e8f9',
    },
    {
      title: 'Job Declined',
      count: defaultState.declined ?? defaultState.DocumentTimeline ?? 0,
      icon: <FaBug />,
      color: '#d66a6a',
      bcg: '#ffeeee',
    },
  ]

  return (
    <Wrapper>
      {state.map((item) => (
        <StatItem key={item.title} {...item} />
      ))}
    </Wrapper>
  )
}

export default State