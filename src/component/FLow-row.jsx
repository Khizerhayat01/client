import React from 'react'
import Wrapper from '../wrappers/RegisterPage'

const FLowRow = ({ type, name, label, labelText, value, defaultValue, onChange, required = false, list }) => {
  // If onChange is provided, use controlled component with value
  // Otherwise, use uncontrolled component with defaultValue
  const isControlled = onChange !== undefined

  // If list is provided, render a select dropdown
  if (list && Array.isArray(list)) {
    return (
      <div className='form-row'>
        <label htmlFor={name} className='form-label'>
          {labelText || label || name}
        </label>
        <select
          id={name}
          name={name}
          {...(isControlled ? { value: value || '', onChange } : { defaultValue: defaultValue || '' })}
          className='form-input'
          required={required}
        >
          {list.map((option, index) => (
            <option key={index} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
    )
  }

  // Otherwise render a regular input
  return (
    <div className='form-row'>
      <label htmlFor={name} className='form-label'>
        {labelText || label || name}
      </label>
      <input
        type={type || 'text'}
        id={name}
        name={name}
        {...(isControlled ? { value: value || '', onChange } : { defaultValue: defaultValue || '' })}
        className='form-input'
        required={required}
      />
    </div>
  )
}

export default FLowRow
