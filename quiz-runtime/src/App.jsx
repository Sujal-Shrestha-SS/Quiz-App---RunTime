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

  const [completedTopics, setCompletedTopics] = useState({
  HTML: false,
  CSS: false,
  JS: false,
  React: false,
});

// function to mark topic complete
// const completeTopic = (topic) => {
//   setCompletedTopics(prev => ({ ...prev, [topic]: true }));
// };

const completeTopic = (topic, status = true) => {
  setCompletedTopics(prev => ({
    ...prev,
    [topic]: status
  }))
}

 

  return (
    <BrowserRouter>
      <Container>

        <Routes>
          <Route path="/" element={<HomePage score={scores} />} />
          <Route path="/quiz/:topic" element={
            <>
            <Sidebar completedTopics={completedTopics} />
            <QuizBlock score={scores} setScore={setScores} onComplete={completeTopic} completedTopics = {completedTopics}/>
            </>
            
            } />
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
