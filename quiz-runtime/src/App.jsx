import React from 'react'
import Sidebar from './components/Sidebar'
import './App.css'
import styled from 'styled-components'
import QuizBlock from './components/QuizBlock'

const App = () => {
  return (
    <Container>

      <Sidebar />
      <QuizBlock />

    </Container>
  )
}

export default App

const Container = styled.div`
  display: flex;
  flex-direction: row;
  height: 100vh;
  

`