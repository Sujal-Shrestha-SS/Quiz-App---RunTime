import React from 'react'
import styled from 'styled-components'

const Sidebar = () => {
  return (
    <Container>
        <SideMenu>
            
        Hello

        <HomeBtn>Home</HomeBtn>

        <QuizTopics>HTML</QuizTopics>
        <Divider />
        <QuizTopics>CSS</QuizTopics>
        <Divider />
        <QuizTopics>JS</QuizTopics>
        <Divider />
        <QuizTopics>React</QuizTopics>

        </SideMenu>

    </Container>
  )
}

export default Sidebar

const Container = styled.div`

`

const SideMenu = styled.nav`
  background-color: red;
  width: 20%;
  height: 100vh;

  display: flex;
  flex-direction: column;
  padding: 20px;
  gap: 12px;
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


