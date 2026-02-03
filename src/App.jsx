import ProfileCard from './components/ProfileCard.jsx';  
import './App.css'; 

function App() {
  return (
    <div className="app-container">
      <h1>Team Gallery</h1>
      
      <div className="gallery-grid">
        <ProfileCard 
          name="Ariana Grande" 
          title="Singer, songwriter" 
          imageUrl="https://www.shutterstock.com/editorial/image-editorial/M9TaA62bMfjfYa3aMDMxNjc=/ariana-grande-440nw-10539888at.jpg" 
        />

        <ProfileCard 
          name="Whitney Houston" 
          title="Singer" 
          imageUrl="https://cdn.artphotolimited.com/images/597605a07938f401374f0c92/1000x1000/whitney-houston-chanteuse.jpg" 
        />

        <ProfileCard 
          name="Zayn Malik" 
          title="Singer"
          imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3LJTKRw0U-WXVCftUiYbDPhMYb6aulESnXA&s" 
        />
      </div>
    </div>
  );
}

export default App;