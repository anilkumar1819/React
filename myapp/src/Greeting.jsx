import React from 'react'

export default function Greeting(props) {
  return (
    <div>
      <h5>Hello {props.name}!, Your age is {props.age}</h5>
      <h5>My Favarote Color is {props.favcolor}</h5>
    </div>
  )
}
