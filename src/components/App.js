import { useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";

export default function App() {
  const [items, setItems] = useState([]);

  function handleAddItem(item) {
    setItems((items) => [...items, item]);
  }

  function handleDeleteItems(id) {
    setItems((items) => items.filter((item) => item.id !== id));
  }

  function handleItemPack(id) {
    //this is use to when packed get strike through style
    setItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }
  function handleClearList() {
    const confrimed = window.confirm(
      "Are you sure you want to delete all the items ? "
    );
    console.log(
      window.confirm("Are you sure you want to delete all the items ? ") //if pop up confirmed prints true
    );
    if (confrimed) setItems([]);
  }

  return (
    <div className="app">
      <Logo />
      <Form onAddItem={handleAddItem} />
      <PackingList
        items={items}
        onDeleteItems={handleDeleteItems}
        onItemPacked={handleItemPack}
        onClearList={handleClearList}
      />
      <Stats items={items} />
    </div>
  );
}
