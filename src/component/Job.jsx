import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import React from 'react'
import Wrapper from '../wrappers/jobs'
import JobInfo from './JobInfo'
import { FaBriefcase, FaCalendarAlt, FaLocationArrow } from 'react-icons/fa'
import { Form, Link } from 'react-router-dom'


dayjs.extend(relativeTime)

const Job = ({ _id, company, position, jobType, jobStatus, jobLocation, createdAt }) => {

  console.log(createdAt)

  // no need for navigate in this component
  const submiting = false


  return (
    <Wrapper>
      <header>
        <div className="main-icon">{company.charAt(0)}</div>
        <div className="info">
          {position}
          {company}
        </div>
      </header>
      <div className="content">
        <div className="content-center">
          <JobInfo icon={<FaLocationArrow />} text={jobLocation} />
          <JobInfo icon={<FaCalendarAlt />} text={dayjs(createdAt).fromNow()} />
          <JobInfo icon={<FaBriefcase />} text={jobType} />
          <div className={`status ${jobStatus}`}>{jobStatus}</div>
        </div>
        <footer className='actions'>
          <Link to={`/dashboard/edit-job/${_id}`} className="btn edit-btn"> 
            Edit
          </Link>
          <Form method="post" action={`/dashboard/delete-job/${_id}`}>
            <button type='submit' className='btn form-btn btn-block' disabled={submiting}>Delete Job</button>
          </Form>
        
        </footer>
      </div>
    </Wrapper>
  )
}

export default Job