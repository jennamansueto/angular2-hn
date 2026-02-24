import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DOMPurify from 'dompurify';
import './user.component.scss';

interface User {
  id: string;
  crated_time: number;
  created: string;
  karma: number;
  avg: number;
  about: string;
}

const API_BASE_URL = 'https://node-hnapi.herokuapp.com';

function fetchUser(id: string): Promise<User> {
  return fetch(`${API_BASE_URL}/user/${id}`).then(res => {
    if (!res.ok) {
      throw new Error(`Failed to fetch user ${id}`);
    }
    return res.json();
  });
}

function UserComponent() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!id) {
      return;
    }

    setUser(null);
    setErrorMessage('');

    fetchUser(id)
      .then(data => {
        setUser(data);
      })
      .catch(() => {
        setErrorMessage('Could not load user ' + id + '.');
      });
  }, [id]);

  const goBack = () => {
    navigate(-1);
  };

  if (!user && !errorMessage) {
    return <div className="loading-section"><div className="loader">Loading...</div></div>;
  }

  if (!user && errorMessage !== '') {
    return <div className="error">{errorMessage}</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="profile">
      <div className="mobile item-header">
        <p className="title-block">
          <span className="back-button" onClick={goBack}></span>
          Profile: {user.id}
        </p>
      </div>
      <div className="main-details">
        <span className="name">{user.id}</span>
        <span className="right">{user.karma} &#9733;</span>
        <p className="age">Created {user.created}</p>
      </div>
      {user.about && (
        <div className="other-details">
          <p dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(user.about) }}></p>
        </div>
      )}
    </div>
  );
}

export default UserComponent;
