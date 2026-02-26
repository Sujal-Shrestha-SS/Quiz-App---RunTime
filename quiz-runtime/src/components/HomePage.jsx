import styled from "styled-components";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <HomeWrapper>
      <Card>
        <Title>RunTime – WebQuiz App</Title>

        <Subtitle>Learn • Test • Improve</Subtitle>

        <Docs>
          <li>This is a web-based quiz application designed to test your knowledge of modern web development.</li>

          <li>The quiz currently includes topics: HTML, CSS, JavaScript, and React.</li>

          <li>Users must complete the HTML quiz first before unlocking CSS.</li>

          <li>After finishing CSS, the JavaScript quiz becomes available.</li>

          <li>Once JavaScript is completed, the React quiz will unlock.</li>

          <li>Your scores are recorded for each topic.</li>

          <li>The sidebar shows which topics are locked or unlocked based on progress.</li>

          <li>The goal is to create a structured learning path from beginner to advanced concepts.</li>
        </Docs>
        <Play onClick={() => navigate('/quiz/HTML')}>Go To Quiz</Play>
      </Card>
    </HomeWrapper>
  );
};

export default HomePage;


const HomeWrapper = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  height: calc(100vh - 80px);
  background: linear-gradient(135deg, #667eea, #764ba2);
  padding: 40px;
  font-family: 'Poppins', sans-serif;
`;

const Card = styled.div`
  width: 720px;
  background: white;
  border-radius: 20px;
  padding: 45px 55px;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 20px 45px rgba(0,0,0,0.2);
`;

const Title = styled.h1`
  text-align: center;
  font-size: 42px;
  color: #4c51bf;
  margin-bottom: 8px;
  font-weight: 700;
`;

const Subtitle = styled.p`
  text-align: center;
  color: #6b7280;
  margin-bottom: 30px;
  font-size: 18px;
  font-weight: 400;
`;

const Docs = styled.ul`
  font-size: 17px;
  line-height: 1.9;
  color: #374151;
  padding-left: 22px;
`;

const Play = styled.button`
  background-color: #2563eb;
  color: #ffffff;
  padding: 12px 24px;
  margin-top: 10px;
  font-size: 16px;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  width: 20%;
  transition: all 0.2s ease-in-out;

  &:hover {
    background-color: #1d4ed8;
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
    background-color: #1e40af;
  }

  &:disabled {
    background-color: #93c5fd;
    cursor: not-allowed;
    transform: none;
  }
`;