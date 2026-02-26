import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'

const HomePage = ({score}) => {
  const navigate = useNavigate()

  return (
    <HomeWrapper>
      {['HTML', 'CSS', 'JS', 'React'].map(topic => (
        <TopicCard
          key={topic}
          onClick={() => navigate(`/quiz/${topic}`)}
        >
          {topic} : {score[topic]}
          
        </TopicCard>
      ))}
    </HomeWrapper>
  )
}

export default HomePage

const HomeWrapper = styled.div`
  flex: 1;
  margin: 24px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
`

const TopicCard = styled.div`
  background-color: #ffffff;
  height: 180px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 24px;
  font-weight: 700;
  cursor: pointer;

  box-shadow: 0 10px 25px rgba(0,0,0,0.08);

  &:hover {
    transform: translateY(-4px);
  }
`
