import styled from "styled-components";

const HomePage = () => {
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