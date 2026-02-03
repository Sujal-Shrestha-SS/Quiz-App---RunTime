import React from 'react'
import styled from 'styled-components'

const Sidebar = ({ activeTopic, setActiveTopic }) => {
  return (
    <SideMenu>
      <Brand>Quiz App</Brand>

      <HomeBtn>Home</HomeBtn>

      <NavSection>
        <NavItem
          active={activeTopic === 'HTML'}
          onClick={() => setActiveTopic('HTML')}
        >
          HTML
        </NavItem>

        <Divider />

        <NavItem
          active={activeTopic === 'CSS'}
          onClick={() => setActiveTopic('CSS')}
        >
          CSS
        </NavItem>

        <Divider />

        <NavItem
          active={activeTopic === 'JS'}
          onClick={() => setActiveTopic('JS')}
        >
          JavaScript
        </NavItem>

        <Divider />

        <NavItem
          active={activeTopic === 'React'}
          onClick={() => setActiveTopic('React')}
        >
          React
        </NavItem>
      </NavSection>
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


