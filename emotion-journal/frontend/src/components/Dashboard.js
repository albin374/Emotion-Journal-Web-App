import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from '../api';

const DashboardContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #F8F9FF 0%, #EFF2FF 100%);
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
`;

const HeroSection = styled.div`
  text-align: center;
  padding: 60px 30px 40px;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: "";
    position: absolute;
    top: -50px;
    left: 50%;
    transform: translateX(-50%);
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, rgba(86, 97, 246, 0.1) 0%, transparent 70%);
    border-radius: 50%;
    z-index: 0;
  }
  
  @media (max-width: 768px) {
    padding: 40px 20px 30px;
  }
`;

const Title = styled.h1`
  color: #1A1A1A;
  font-weight: 800;
  font-size: 3.5rem;
  letter-spacing: -1.5px;
  margin: 0 0 15px;
  position: relative;
  background: linear-gradient(135deg, #5661F6 0%, #8B95F9 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled.p`
  color: #4A5568;
  font-size: 1.4rem;
  font-weight: 400;
  margin: 0;
  position: relative;
  
  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const LogoutButton = styled.button`
  position: absolute;
  top: 30px;
  right: 30px;
  background: transparent;
  color: #5661F6;
  border: 1px solid #C7D2FE;
  padding: 10px 20px;
  border-radius: 50px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  letter-spacing: 0.3px;
  
  &:hover {
    background: #EEF2FF;
    transform: translateY(-2px);
    box-shadow: 0 4px 10px rgba(86, 97, 246, 0.15);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  @media (max-width: 768px) {
    top: 20px;
    right: 20px;
    padding: 8px 16px;
  }
`;

const EmotionSection = styled.div`
  display: flex;
  justify-content: center;
  padding: 20px;
  margin-bottom: 30px;
  flex-direction: column;
  align-items: center;
`;

const EmotionStrip = styled.div`
  display: flex;
  gap: 20px;
  padding: 15px;
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 30px rgba(86, 97, 246, 0.1);
  border: 1px solid rgba(86, 97, 246, 0.15);
  max-width: 900px;
  overflow-x: auto;
  margin-bottom: 20px;
  
  &::-webkit-scrollbar {
    height: 0;
  }
  
  @media (max-width: 768px) {
    gap: 15px;
    padding: 12px;
  }
`;

const EmotionBubble = styled.button`
  padding: 20px;
  border: none;
  background: ${props => {
    switch (props.emotion) {
      case 'Happy': return '#FEF3C7';
      case 'Sad': return '#DBEAFE';
      case 'Angry': return '#FEE2E2';
      case 'Calm': return '#D1FAE5';
      case 'Stress': return '#FED7AA';
      default: return '#F3F4F6';
    }
  }};
  color: #1A1A1A;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  font-weight: 600;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  width: 90px;
  height: 90px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  
  &:hover {
    transform: translateY(-8px) scale(1.05);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  }
  
  &:active {
    transform: translateY(-5px) scale(1.02);
  }
  
  ${props => props.selected && `
    transform: translateY(-8px) scale(1.05);
    box-shadow: 0 0 0 4px #5661F6, 0 10px 25px rgba(0, 0, 0, 0.15);
  `}
  
  @media (max-width: 768px) {
    width: 70px;
    height: 70px;
    padding: 15px;
    font-size: 0.9rem;
  }
`;

const CustomEmotionInput = styled.input`
  width: 100%;
  max-width: 500px;
  padding: 16px 20px;
  border: 1px solid #E2E6F5;
  border-radius: 50px;
  font-size: 16px;
  transition: all 0.3s ease;
  background-color: rgba(255, 255, 255, 0.8);
  box-shadow: 0 4px 15px rgba(86, 97, 246, 0.1);
  color: #1A1A1A;
  
  &:focus {
    outline: none;
    border-color: #5661F6;
    box-shadow: 0 0 0 3px rgba(86, 97, 246, 0.15);
  }
  
  &::placeholder {
    color: #A0AEC0;
  }
`;

const JournalSection = styled.div`
  display: flex;
  justify-content: center;
  padding: 0 30px 40px;
`;

const JournalCard = styled.div`
  background: white;
  border-radius: 25px;
  padding: 35px;
  box-shadow: 0 15px 50px rgba(86, 97, 246, 0.12);
  border: 1px solid rgba(86, 97, 246, 0.1);
  width: 100%;
  max-width: 800px;
  position: relative;
  animation: floatIn 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
  
  @keyframes floatIn {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  @media (max-width: 768px) {
    padding: 25px 20px;
    margin: 0 15px;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 25px;
  border: 1px solid #E2E6F5;
  border-radius: 20px;
  font-size: 16px;
  resize: vertical;
  min-height: 200px;
  transition: all 0.3s ease;
  background-color: #FFFFFF;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.03);
  color: #1A1A1A;
  line-height: 1.7;
  margin-bottom: 25px;
  
  &:focus {
    outline: none;
    border-color: #5661F6;
    box-shadow: 0 0 0 3px rgba(86, 97, 246, 0.15);
  }
  
  &::placeholder {
    color: #A0AEC0;
  }
  
  @media (max-width: 768px) {
    padding: 20px;
    min-height: 150px;
  }
`;

const SubmitButton = styled.button`
  background: #5661F6;
  color: white;
  border: none;
  padding: 16px 32px;
  border-radius: 50px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  letter-spacing: 0.5px;
  box-shadow: 0 5px 20px rgba(86, 97, 246, 0.3);
  display: block;
  margin: 0 auto;
  
  &:hover {
    background: #4A55E0;
    transform: translateY(-3px) scale(1.03);
    box-shadow: 0 8px 25px rgba(86, 97, 246, 0.4);
  }
  
  &:active {
    transform: translateY(-1px) scale(1.01);
    box-shadow: 0 3px 15px rgba(86, 97, 246, 0.3);
  }
  
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }
  
  @media (max-width: 768px) {
    padding: 14px 28px;
  }
`;

const HistorySection = styled.div`
  padding: 20px 40px 60px;
  
  @media (max-width: 768px) {
    padding: 20px 20px 40px;
  }
`;

const SectionTitle = styled.h2`
  color: #1A1A1A;
  font-weight: 700;
  font-size: 2rem;
  letter-spacing: -0.5px;
  margin: 0 0 30px;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 1.7rem;
    margin-bottom: 25px;
  }
`;

const EntriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 25px;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

const EntryCard = styled.div`
  background: white;
  border-radius: 22px;
  padding: 25px;
  box-shadow: 0 8px 25px rgba(86, 97, 246, 0.08);
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  border: 1px solid rgba(86, 97, 246, 0.08);
  animation: cardAppear 0.5s ease-out;
  animation-fill-mode: both;
  
  @keyframes cardAppear {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 35px rgba(86, 97, 246, 0.15);
  }
`;

const EntryHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 12px;
  border-bottom: 1px solid #EDF2F7;
`;

const EntryEmotion = styled.span`
  font-weight: 600;
  font-size: 1rem;
  color: #5661F6;
  background: #EEF2FF;
  padding: 8px 18px;
  border-radius: 50px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const EntryDate = styled.span`
  color: #718096;
  font-size: 0.85rem;
  font-weight: 500;
`;

const EntryNote = styled.p`
  color: #4A5568;
  line-height: 1.7;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 15px;
`;

const NoEntries = styled.div`
  text-align: center;
  color: #718096;
  font-style: italic;
  padding: 60px 20px;
  background: linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%);
  border-radius: 20px;
  margin-top: 10px;
  grid-column: 1 / -1;
  
  &::before {
    content: "📝";
    display: block;
    font-size: 3rem;
    margin-bottom: 20px;
  }
`;

const getEmotionEmoji = (emotion) => {
  switch (emotion) {
    case 'Happy': return '😊';
    case 'Sad': return '😢';
    case 'Angry': return '😠';
    case 'Calm': return '😌';
    case 'Stress': return '😰';
    default: return '💭';
  }
};

const Dashboard = () => {
  const [emotion, setEmotion] = useState('');
  const [customEmotion, setCustomEmotion] = useState('');
  const [note, setNote] = useState('');
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const username = localStorage.getItem('username');

  // Predefined emotions with specific colors
  const predefinedEmotions = ['Happy', 'Sad', 'Angry', 'Calm', 'Stress'];

  // Check if user is authenticated
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    } else {
      fetchEntries();
    }
  }, [navigate]);

  const fetchEntries = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_BASE_URL}/api/entries`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setEntries(response.data);
    } catch (error) {
      console.error('Error fetching entries:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Use custom emotion if provided, otherwise use selected emotion
    const emotionToSave = customEmotion || emotion;
    
    if (!emotionToSave || !note) {
      alert('Please select or type an emotion and write a note');
      return;
    }

    setLoading(true);
    
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(`${API_BASE_URL}/api/entries`, 
        { emotion: emotionToSave, note },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.status === 201) {
        setEntries([response.data, ...entries]);
        setEmotion('');
        setCustomEmotion('');
        setNote('');
      }
    } catch (error) {
      console.error('Error saving entry:', error);
      alert('Failed to save entry');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  };

  return (
    <DashboardContainer>
      <HeroSection>
        <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
        <Title>Emotion Journal</Title>
        <Subtitle>How are you feeling today?</Subtitle>
      </HeroSection>

      <EmotionSection>
        <EmotionStrip>
          {predefinedEmotions.map((emo) => (
            <EmotionBubble
              key={emo}
              type="button"
              emotion={emo}
              selected={emotion === emo && !customEmotion}
              onClick={() => {
                setEmotion(emo);
                setCustomEmotion('');
              }}
            >
              <span style={{ fontSize: '1.8rem' }}>{getEmotionEmoji(emo)}</span>
              <span>{emo}</span>
            </EmotionBubble>
          ))}
        </EmotionStrip>
        <CustomEmotionInput
          type="text"
          value={customEmotion}
          onChange={(e) => {
            setCustomEmotion(e.target.value);
            setEmotion('');
          }}
          placeholder="Or type your own emotion..."
        />
      </EmotionSection>

      <JournalSection>
        <JournalCard>
          <TextArea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write about how you feel..."
          />
          <SubmitButton type="button" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Saving...' : 'Save Entry'}
          </SubmitButton>
        </JournalCard>
      </JournalSection>

      <HistorySection>
        <SectionTitle>Your Emotion History</SectionTitle>
        <EntriesGrid>
          {entries.length === 0 ? (
            <NoEntries>No entries yet. Share how you're feeling!</NoEntries>
          ) : (
            entries.map((entry, index) => (
              <EntryCard 
                key={entry.id} 
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <EntryHeader>
                  <EntryEmotion>{getEmotionEmoji(entry.emotion)} {entry.emotion}</EntryEmotion>
                  <EntryDate>
                    {new Date(entry.timestamp).toLocaleDateString()}
                  </EntryDate>
                </EntryHeader>
                <EntryNote>{entry.note}</EntryNote>
              </EntryCard>
            ))
          )}
        </EntriesGrid>
      </HistorySection>
    </DashboardContainer>
  );
};

export default Dashboard;