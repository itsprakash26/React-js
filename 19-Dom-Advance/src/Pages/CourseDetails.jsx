import React from 'react'
import { useParams } from 'react-router'


const CourseDetails = () => {

const params = useParams()
// console.log(params.id);



  return (
    <div>
      <h1>{params.id} Course Details</h1>
    </div>
  )
}

export default CourseDetails
