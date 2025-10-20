import './App.css';

function Profile() {
  const scientists = [
    {
      name: 'Katherine Johnson',
      bio: 'Mathematician • NASA • Pioneer in orbital mechanics',
      imageUrl: 'https://i.imgur.com/MK3eW3Am.jpg',
      quote: 'We will always have STEM with us. Some things will drop out of the public eye and go away, but there will always be science, engineering, and technology.'
    },
    {
      name: 'Isaac Newton',
      bio: 'Mathematician, Physicist • Key figure in the Scientific Revolution',
      imageUrl: 'https://cdn.mos.cms.futurecdn.net/v2/t:0,l:325,cw:836,ch:836,q:80,w:836/3buDqF4oZrEByNRVBgYwmm.jpg',
      quote: 'If I have seen further it is by standing on the shoulders of Giants.'
    }
  ];

  return (
    <div className="profiles">
      {scientists.map((person, index) => (
        <div key={index} className="profile">
          <img src={person.imageUrl} alt={person.name} />
          <h2 className="profile__name">{person.name}</h2>
          <p className="profile__bio">{person.bio}</p>
          <blockquote className="profile__quote">"{person.quote}"</blockquote>
        </div>
      ))}
    </div>
  );
}

export default Profile;
