import React from 'react'
import styled from 'styled-components'

const Options = ({options, correctAns, selectedOption, setSelectedOption}) => {

  const handleClick = (option) => {
  if (selectedOption) return // block re-click

  const isCorrect = option === correctAns
  setSelectedOption(option, isCorrect)
}


  const getBackgroundColor = (option) => {
    if(!selectedOption) return 'white';

    if(option === correctAns) return '#22c55e';
    if(option === selectedOption) return '#ef4444';

    return 'white'
  }
  return (
     <>
        <OptionsRow>
            {/* <OptionsBlock>Chelsea</OptionsBlock>
            <OptionsBlock>PSG</OptionsBlock> */}

            {options.slice(0,2).map(option => (
              <OptionsBlock key={option}
                onClick={() => handleClick(option)}
                bgColor={getBackgroundColor(option)}
                disabled={!!selectedOption}
                >

                {option}
              </OptionsBlock>


            ))}
        </OptionsRow>

        <OptionsRow>
                {/* <OptionsBlock>Fluminense</OptionsBlock>
                <OptionsBlock>Palmeiras</OptionsBlock> */}

                {options.slice(2,4).map(option => (

                  <OptionsBlock key = {option}
                      onClick={() => handleClick(option)}
                    bgColor={getBackgroundColor(option)}
                    disabled={!!selectedOption}
                  >
                    {option}
                  </OptionsBlock>
                ))}
        </OptionsRow>
     
     </>
  )
}

export default Options


const OptionsRow = styled.div`
  max-width: 800px;            /* SAME as question */
  width: 100%;
  padding: 24px 32px;
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
  font-size: 20px;
  background-color: transparent;
`


const OptionsBlock = styled.div`
  width: 35%;
  padding: 14px 16px;
  font-family: "Vend Sans", sans-serif;
  

  border: 2px solid #e5e7eb;
  background-color: ${props => props.bgColor};
  border-radius: 8px;

  text-align: center;
  cursor: ${props => (props.disabled ? 'not-allowed' : 'pointer')};

  transition: all 0.2s ease;

  &:hover {
    background-color: ${props =>
      props.disabled ? props.bgColor : '#f1f5f9'};
  }
`;

