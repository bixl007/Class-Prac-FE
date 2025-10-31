import React from 'react'

export const Student = ({name, email, age, isStudent, hobbies}) => {
  return (
    <div className='stdDetails'>
      <h2>{name}</h2>
      <p>{email}</p>
      <p>Age: {age}</p>
      <p>Hobbies: {hobbies.map(hobby => <span key={hobby}>{hobby}</span>)}</p>
      <p>Status: {isStudent ? "Student" : "Not a Student"}</p>
    </div>
  )
}
