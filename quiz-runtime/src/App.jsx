import { BrowserRouter, Routes, Route } from 'react-router-dom'
import styled from 'styled-components'

import Sidebar from './components/Sidebar'
import QuizBlock from './components/QuizBlock'
import HomePage from './components/HomePage'
import { useState } from 'react'

const App = () => {

  const [scores, setScores] = useState({
    HTML: 0,
    CSS: 0,
    JS: 0,
    React: 0
  });

 

  return (
    <BrowserRouter>
      <Container>
        <Sidebar />

        <Routes>
          <Route path="/" element={<HomePage score={scores} />} />
          <Route path="/quiz/:topic" element={<QuizBlock score={scores} setScore={setScores} />} />
        </Routes>

      </Container>
    </BrowserRouter>
  )
}

export default App

const Container = styled.div`
  display: flex;
  flex-direction: row;
  height: 100vh;
`
