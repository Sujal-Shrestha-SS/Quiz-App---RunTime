import React from 'react'
import styled from 'styled-components'

const NavigateQuiz = ({handlePrev, handleNext, questions, currentIndex,  isAnswered}) => {
  return (
    <NavQuiz>
    
                
    
                <NavBtns onClick={handlePrev} 
                  disabled={currentIndex === 0}>
                    Prev
                </NavBtns>
    
                <NavBtns onClick={handleNext} 
                  disabled={!isAnswered}>
                    {currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next'}
                </NavBtns>
    
    </NavQuiz>
  )
}

export default NavigateQuiz



const NavQuiz = styled.div`
  
  background-color: transparent;
  max-width: 860px;
  width: 100%;
  /* padding: 24px 32px; */
  display: flex;
  justify-content: space-between;

`

const NavBtns = styled.button`
  /* margin-top: 32px; */
  

  padding: 14px 28px;

  font-size: 16px;
  font-weight: 600;

  background-color: #d86b38;   /* primary blue */
  color: #ffffff;

  border: none;
  

  cursor: pointer;

  transition: all 0.2s ease;

  &:hover {
    background-color: #2563eb;
    transform: translateY(-1px);
  }

 
  

`