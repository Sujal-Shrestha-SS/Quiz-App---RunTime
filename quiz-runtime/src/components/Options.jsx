import React from 'react'
import styled from 'styled-components'

const Options = ({options, correctAns, selectedOption, setSelectedOption}) => {

  const handleClick = (option) => {
    if(selectedOption) return; // block re-click
    setSelectedOption(option);
  };

  const getBorderColor = (option) => {
    if(!selectedOption) return '#ebe5e5';

    if(option === correctAns) return '#22c55e';
    if(option === selectedOption) return '#ef4444';

    return '#e5e7eb'
  }
  return (
     <>
        <OptionsRow>
            {/* <OptionsBlock>Chelsea</OptionsBlock>
            <OptionsBlock>PSG</OptionsBlock> */}

            {options.slice(0,2).map(option => (
              <OptionsBlock key={option}
                onClick={() => handleClick(option)}
                borderColor={getBorderColor(option)}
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
                    borderColor={getBorderColor(option)}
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
  background-color: #11dccf;
`


const OptionsBlock = styled.div`
  width: 35%;              /* shorter than question */
  padding: 14px 16px;

  border: 2px solid ${props => props.borderColor};
  background-color: white;
  border-radius: 8px;

  text-align: center;
  /* cursor: pointer; */
  cursor: ${props => (props.disabled ? 'not-allowed' : 'pointer')};

  transition: all 0.2s ease;

  &:hover {
    /* background-color: #f1f5f9; */
    background-color: ${props =>
      props.disabled ? 'white' : '#f1f5f9'};
  }
   
  
`
