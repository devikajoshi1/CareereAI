import { useState } from 'react';
import {
  UserRound,
  Mail,
  BriefcaseBusiness,
  Code,
  Save,
} from 'lucide-react';

import './Profile.css';

function Profile() {
  const [profile, setProfile] = useState(() => {
  const savedProfile = localStorage.getItem('careerAIProfile');

  if (savedProfile) {
    return JSON.parse(savedProfile);
  }

  return {
    name: '',
    email: '',
    careerGoal: 'Frontend Developer',
    experience: 'Fresher',
    skills: '',
  };
});

  const [isSaved, setIsSaved] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setProfile({
      ...profile,
      [name]: value,
    });

    setIsSaved(false);
  }

  function handleSave(event) {
  event.preventDefault();

  localStorage.setItem(
    'careerAIProfile',
    JSON.stringify(profile)
  );

  setIsSaved(true);
}

  return (
    <div className="profile-page">
      <div className="profile-heading">
        <h1>My Profile</h1>
        <p>Manage your personal and career information.</p>
      </div>

      <div className="profile-card">
        <div className="profile-avatar">
          <UserRound size={32} />
        </div>

        <h2>Personal Information</h2>
        <p>Update your profile details below.</p>

        <form onSubmit={handleSave}>
          <div className="profile-form-group">
            <label>Full Name</label>
            <div className="profile-input">
              <UserRound size={18} />
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={profile.name}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="profile-form-group">
            <label>Email Address</label>
            <div className="profile-input">
              <Mail size={18} />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={profile.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="profile-form-group">
            <label>Career Goal</label>
            <div className="profile-input">
              <BriefcaseBusiness size={18} />
              <select
                name="careerGoal"
                value={profile.careerGoal}
                onChange={handleChange}
              >
                <option>Frontend Developer</option>
                <option>React Developer</option>
                <option>Java Developer</option>
                <option>Full Stack Developer</option>
              </select>
            </div>
          </div>

          <div className="profile-form-group">
            <label>Experience Level</label>
            <select
              name="experience"
              value={profile.experience}
              onChange={handleChange}
            >
              <option>Fresher</option>
              <option>1–2 Years</option>
              <option>3–5 Years</option>
            </select>
          </div>

          <div className="profile-form-group">
            <label>Technical Skills</label>
            <div className="profile-input">
              <Code size={18} />
              <input
                type="text"
                name="skills"
                placeholder="React, JavaScript, HTML, CSS..."
                value={profile.skills}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="profile-save-btn">
            <Save size={17} />
            Save Profile
          </button>

          {isSaved && (
            <p className="profile-success">
              Profile saved successfully!
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Profile;