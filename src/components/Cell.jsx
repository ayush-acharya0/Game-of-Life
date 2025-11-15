import React from 'react'
import '../styles/Cell.css'

 const Cell = ({alive,onClick}) => {
  return (
    <div className={alive? 'aliveCell' :'deadCell'} onClick={onClick}> </div>
  )
}
export default Cell