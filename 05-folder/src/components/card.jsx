
const Card = () => {
  return (
    <div className="card">
      <div className="image-box">
        <img src="https://pbs.twimg.com/media/G8BItPzXEAUDWi4?format=jpg&name=medium"alt=""/>
      </div>

      <div className="content">
        <h2>Lebanese Lemon Garlic Chicken</h2>

        <p>
          A fragrant and spicy stir-fry with fresh Thai basil, chillies,
          and tender chicken served.
        </p>

        <div className="info">
          <span>⏱ 20 mins</span>
          <span>👥 4 serving</span>
          <span>👨‍🍳 Medium</span>
        </div>

        <div className="tags">
          <span>Yogurt</span>
          <span>Olive Oil</span>
          <span>+8</span>
        </div>

        <button>Start Cooking</button>
      </div>
    </div>
  );
};

export default Card;
