import React from 'react'
import styled from 'styled-components'

const Sidebar = ({activeTopic, setActiveTopic}) => {
  return (
    
        <SideMenu>
            
        Hello

        <HomeBtn>Home</HomeBtn>

        <QuizTopics
          onClick={() => setActiveTopic('HTML')}
          active={activeTopic === 'HTML'}
        >
          HTML
        </QuizTopics>

        <Divider />
        <QuizTopics
          onClick={() => setActiveTopic('CSS')}
          active={activeTopic === 'CSS'}
        >
          CSS
        </QuizTopics>

        <Divider />
        <QuizTopics
          onClick={() => setActiveTopic('JS')}
          active={activeTopic === 'JS'}
        >
          JS
        </QuizTopics>

        <Divider />
        <QuizTopics
          onClick={() => setActiveTopic('React')}
          active={activeTopic === 'React'}
        >
          React
        </QuizTopics>

        <Divider />
        

        </SideMenu>

    
  )
}

export default Sidebar



const SideMenu = styled.nav`
  background-color: red;
  width: 20%;
  height: calc(100vh - 40px);

  display: flex;
  flex-direction: column;
  padding: 20px;
  gap: 12px;
  overflow: hidden;
`


const QuizTopics = styled.button`
  padding: 12px;
  border: none;
  border-radius: 6px;
  background-color: white;
  cursor: pointer;
  font-size: 16px;

  &:hover {
    background-color: #f0f0f0;
  }
`

const HomeBtn = styled(QuizTopics)`
  background-color: #ffd700; /* different color */

  &:hover {
    background-color: #ffcc00;
  }
`


const Divider = styled.hr`
  width: 100%;
  border: none;
  border-top: 2px solid rgba(255, 255, 255, 0.7);
  margin: 16px 0;
`


