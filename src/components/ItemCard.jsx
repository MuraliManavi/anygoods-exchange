function ItemCard(props) {
  return (
    <div style={{
      border: "1px solid black",
      padding: "10px",
      margin: "10px",
      width: "200px"
    }}>
      <img 
        src={props.image} 
        alt="item" 
        style={{width: "100%"}}
      />
      <h3>{props.name}</h3>
      <p>{props.description}</p>
    </div>
  );
}

export default ItemCard;