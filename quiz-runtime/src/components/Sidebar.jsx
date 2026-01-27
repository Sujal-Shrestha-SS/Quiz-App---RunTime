import React from 'react'
import styled from 'styled-components'

const Sidebar = () => {
  return (
    <Container>
        <SideMenu>
            
        Hello

        <QuizTopics>HTML</QuizTopics>
        <QuizTopics>CSS</QuizTopics>
        <QuizTopics>JS</QuizTopics>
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

`

const QuizTopics = styled.button`
    
`