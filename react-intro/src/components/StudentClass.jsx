import React from 'react'


class StudentClass extends React.Component {
  render() {
    const {name, email, age, isStudent, hobbies} = this.props;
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
}

export default StudentClass;