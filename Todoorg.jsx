import React, { useState, useEffect } from 'react'

export default function Todoorg() {

  const [text, settext] = useState('')
  const [state, setstate] = useState([])

  
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem('todos'))
    if (savedTodos) {
      setstate(savedTodos)
    }
  }, [])

  
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(state))
  }, [state])

  function handlechange(e) {
    settext(e.target.value)
  }

  function handlesubmit(e) {
    e.preventDefault()
    if (text.trim() === '') return
    setstate([...state, text])
    settext('')
  }

  function Delete(id) {
    let ans = state.filter((el, i) => i !== id)
    setstate(ans)
  }

  function Edit(id) {
    settext(state[id])
    let ans = state.filter((el, i) => i !== id)
    setstate(ans)
  }

  return (
    <div>
      <form onSubmit={handlesubmit}>
        <input
          type="text"
          value={text}
          placeholder='enter name'
          onChange={handlechange}
        />
        <input type="submit" />
      </form>

      {
        state.map((el, i) => {
          return (
            <div key={i}>
              <li>{el}</li>
              <button onClick={() => Delete(i)}>Delete</button>
              <button onClick={() => Edit(i)}>Edit</button>
            </div>
          )
        })
      }
    </div>
  )
}