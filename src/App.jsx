import './App.css';

function Profile() {
  // Step 6: Display Data with Curly Braces
  const name = 'Katherine Johnson';
  const bio = 'Mathematician • NASA • Pioneer in orbital mechanics';
  const imageUrl = 'https://i.imgur.com/MK3eW3Am.jpg';

  return (
    <div className="profile">
      <img
        src={imageUrl}
        alt={name}
      />
      <h2 className="profile__name">{name}</h2>
      <p className="profile__bio">{bio}</p>
    </div>
  );
}

export default Profile;
