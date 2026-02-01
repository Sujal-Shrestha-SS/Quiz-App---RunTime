import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import './App.css'
import styled from 'styled-components'
import QuizBlock from './components/QuizBlock'

const App = () => {
  const [activeTopic, setActiveTopic] = useState('HTML')
  return (
    <Container>

      <Sidebar activeTopic={activeTopic} setActiveTopic={setActiveTopic} />
      <QuizBlock activeTopic={activeTopic} key={activeTopic} />

    </Container>
  )
}

export default App

const Container = styled.div`
  display: flex;
  flex-direction: row;
  height: 100vh;
  

`