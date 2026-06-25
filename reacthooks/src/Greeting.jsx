import React from 'react'

export default function Greeting(props) {
  return (
    <div>
      <h3>Hello, {props.name} </h3>
      <h2>My Fav Colors is {props.color}</h2>
    </div>
  )
}
