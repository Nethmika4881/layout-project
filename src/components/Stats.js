export default function Stats({ items }) {
  if (!items.length)
    return (
      <p className="stats">
        <em>Start adding some items to packing list</em>
      </p>
    );
  const numOfPacked = items.filter((item) => item.packed === true).length;
  const numOfItems = items.length;
  const percentage = Math.round((numOfPacked * 100) / numOfItems);
  return (
    <footer className="stats">
      <em>
        {" "}
        {percentage === 100
          ? "You got everything! Ready to go ✈️"
          : ` 💼 You have ${numOfItems} items on your list,and you already packed{" "}
        ${numOfPacked}(${percentage}%)`}
      </em>
    </footer>
  );
}
