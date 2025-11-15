import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const LoginContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #F8F9FF;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
`;

const LoginForm = styled.form`
  background: white;
  padding: 40px;
  border-radius: 22px;
  box-shadow: 0 15px 50px rgba(86, 97, 246, 0.15);
  width: 100%;
  max-width: 450px;
  border: 1px solid rgba(86, 97, 246, 0.1);
  animation: fadeIn 0.5s ease-out;
  
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 30px;
  color: #1A1A1A;
  font-weight: 600;
  font-size: 28px;
  letter-spacing: -0.5px;
`;

const InputGroup = styled.div`
  margin-bottom: 25px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 10px;
  color: #1A1A1A;
  font-weight: 500;
  font-size: 15px;
`;

const Input = styled.input`
  width: 100%;
  padding: 16px 20px;
  border: 1px solid #E2E8F0;
  border-radius: 16px;
  font-size: 16px;
  transition: all 0.3s ease;
  background-color: #FFFFFF;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.02);
  color: #1A1A1A;
  
  &:focus {
    outline: none;
    border-color: #5661F6;
    box-shadow: 0 0 0 3px rgba(86, 97, 246, 0.1);
  }
  
  &::placeholder {
    color: #A0AEC0;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 16px;
  background: #5661F6;
  color: white;
  border: none;
  border-radius: 18px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 15px rgba(86, 97, 246, 0.2);
  
  &:hover {
    background: #4A55E0;
    transform: translateY(-2px);
    box-shadow: 0 7px 20px rgba(86, 97, 246, 0.3);
  }
  
  &:active {
    transform: translateY(0);
    box-shadow: 0 2px 10px rgba(86, 97, 246, 0.2);
  }
  
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }
`;

const ErrorMessage = styled.div`
  color: #E53E3E;
  text-align: center;
  margin-bottom: 20px;
  padding: 14px;
  border-radius: 16px;
  background-color: rgba(254, 235, 235, 0.6);
  border: 1px solid rgba(229, 62, 62, 0.1);
`;

const RegisterLink = styled.div`
  text-align: center;
  margin-top: 25px;
  color: #718096;
  
  a {
    color: #5661F6;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s ease;
    
    &:hover {
      color: #4A55E0;
      text-decoration: underline;
    }
  }
`;

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setLoading(true);
    setError('');
    
    try {
      const response = await axios.post('http://localhost:5000/api/login', {
        username,
        password
      });
      
      // Save token to localStorage
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('username', response.data.username);
      
      // Redirect to dashboard
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to login. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LoginContainer>
      <LoginForm onSubmit={handleSubmit}>
        <Title>Login to Emotion Journal</Title>
        
        {error && <ErrorMessage>{error}</ErrorMessage>}
        
        <InputGroup>
          <Label htmlFor="username">Username</Label>
          <Input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="Enter your username"
          />
        </InputGroup>
        
        <InputGroup>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Enter your password"
          />
        </InputGroup>
        
        <Button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </Button>
        
        <RegisterLink>
          Don't have an account? <Link to="/register">Register here</Link>
        </RegisterLink>
      </LoginForm>
    </LoginContainer>
  );
};

export default Login;