import React from 'react'
import { css } from '@emotion/css'
import { useStore } from '@/store.ts'

const appStyle = css`
  font-family: Arial, sans-serif;
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  text-align: center;
`

const buttonStyle = css`
  background-color: #4caf50;
  border: none;
  color: white;
  padding: 10px 20px;
  margin: 0 10px;
  font-size: 16px;
  cursor: pointer;
  border-radius: 4px;
  transition: background-color 0.3s;

  &:hover {
    background-color: #45a049;
  }

  &:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
  }
`

const counterStyle = css`
  font-size: 2rem;
  margin: 20px 0;
  font-weight: bold;
`

const App: React.FC = () => {
  const { count, increment, decrement, reset } = useStore()

  return (
    <div className={appStyle}>
      <h1>React + TypeScript + Zustand + Emotion</h1>
      <p className={counterStyle}>{count}</p>
      <div>
        <button className={buttonStyle} onClick={decrement} disabled={count <= 0}>
          Decrement
        </button>
        <button className={buttonStyle} onClick={reset} style={{ backgroundColor: '#f44336' }}>
          Reset
        </button>
        <button className={buttonStyle} onClick={increment}>
          Increment
        </button>
      </div>
    </div>
  )
}

export default App
