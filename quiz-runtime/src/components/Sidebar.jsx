import React from 'react'
import styled from 'styled-components'
import { useNavigate, useLocation } from 'react-router-dom'

import logo from '/images/applogo.png'
import htmlLogo from '/images/html.png'
import cssLogo from '/images/css.png'
import jsLogo from '/images/js.png'
import reactLogo from '/images/react.png'

const Sidebar = ({completedTopics}) => {
  const navigate = useNavigate()
  const location = useLocation()

  const activeTopic = location.pathname.split('/')[2];

    // helper to check if topic is locked
  const isLocked = (topic) => {
    // HTML is always unlocked
    if (topic === 'HTML') return false;
    // other topics unlocked only if previous topic completed
    if (topic === 'CSS') return !completedTopics['HTML'];
    if (topic === 'JS') return !completedTopics['CSS'];
    if (topic === 'React') return !completedTopics['JS'];
  };

  const handleNavigate = (topic) => {
    if (isLocked(topic)) {
      
      return;
    }
    navigate(`/quiz/${topic}`);
  };

  return (
    <SideMenu>
      <Brand>Quiz App</Brand>

      <HomeBtn onClick={() => navigate('/')}>
        Home
      </HomeBtn>

      <NavSection>
        <NavItem
          active={activeTopic === 'HTML'}
          onClick={() => handleNavigate('HTML')}
        >
          HTML
          <img src={htmlLogo} alt="HTML Logo"/>

        </NavItem>

        <Divider />

        <NavItem
          active={activeTopic === 'CSS'}
          onClick={() => handleNavigate('CSS')}
          disabled={isLocked('CSS')}
        >
          CSS
          <img src={cssLogo} alt="CSS Logo"/>
        </NavItem>

        <Divider />

        <NavItem
          active={activeTopic === 'JS'}
          onClick={() => handleNavigate('JS')}
          disabled={isLocked('JS')}
        >
          JavaScript
          <img src={jsLogo} alt="JS Logo"/>
        </NavItem>

        <Divider />

        <NavItem
          active={activeTopic === 'React'}
          onClick={() => handleNavigate('React')}
          disabled={isLocked('React')}
        >
          React
         <img src={reactLogo} alt="React Logo" style={{ width: "15%" }} />
        </NavItem>
      </NavSection>

      <SidebarLogo>
          <img src={logo} alt="App Logo" />
      </SidebarLogo>
    </SideMenu>
  )
}

export default Sidebar




const SideMenu = styled.nav`
  width: 260px;
  height: calc(100vh - 48px);
  background-color: #0f172a;

  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  gap: 24px;

  font-family: 'Inter', sans-serif;
`

const Brand = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: #ffffff;
  text-align: center;
  letter-spacing: 0.5px;
`

const NavSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const NavItem = styled.button`
  padding: 14px 16px;
  margin-top: 20px;
  border-radius: 10px;
  border: none;
  display: flex;
  justify-content: space-between;
  font-size: 15px;
  font-weight: 500;
  text-align: left;

  background-color: ${({ active, disabled }) =>
    active ? '#2563EB' : disabled ? '#334155' : 'transparent'};
  color: ${({ active, disabled }) =>
    active ? '#ffffff' : disabled ? '#94a3b8' : '#cbd5f5'};

  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  transition: all 0.2s ease;

  &:hover {
    background-color: ${({ active, disabled }) =>
      active ? '#2563EB' : disabled ? '#334155' : '#1e293b'};
    color: ${({ disabled }) => (disabled ? '#94a3b8' : '#ffffff')};
  }

  img{
    width: 10%;
  }
`;

const HomeBtn = styled(NavItem)`
  background-color: #22c55e;
  color: #ffffff;
  font-weight: 600;
  justify-content: center;
  

  &:hover {
    background-color: #16a34a;
  }
`

const Divider = styled.hr`
  border: none;
  border-top: 1px solid #334155;
  margin: 4px 0;
`


const SidebarLogo = styled.div`
  
  display: flex;
  justify-content: center;
  align-items: center;
 
  

  img {
    width: 70%;
    
    
  }
`;