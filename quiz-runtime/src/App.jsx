import { BrowserRouter, Routes, Route } from 'react-router-dom'
import styled from 'styled-components'

import Sidebar from './components/Sidebar'
import QuizBlock from './components/QuizBlock'
import HomePage from './components/HomePage'
import { useState } from 'react'

const App = () => {

  const [htmlScore, setHtmlScore] = useState(0);

  return (
    <BrowserRouter>
      <Container>
        <Sidebar />

        <Routes>
          <Route path="/" element={<HomePage score={htmlScore} />} />
          <Route path="/quiz/:topic" element={<QuizBlock score={htmlScore} setScore={setHtmlScore} />} />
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
