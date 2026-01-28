import React from 'react'
import styled from 'styled-components'

const LogoHeader = () => {
  return (
    <Header>
        RunTime
    </Header>
  )
}

export default LogoHeader

const Header = styled.header`
  padding: 20px;
  font-size: 24px;
  font-weight: 700;
  max-width: 200px;
  width: 100%;

  color: #0f172a;
  background-color: #43bbd6;

  border: 2px solid #e5e7eb;
  border-top: none;        /* 👈 top border invisible */
  border-radius: 0px 0px 10px 10px;

  text-align: center;
  
`
