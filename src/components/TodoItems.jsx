import TodoItem from "./TodoItem.jsx";
import styles from "./TodoItems.module.css";
const TodoItems = ({ todoItems }) => {
  return (
    <div className={styles.itemContainer}>
      {todoItems.map((item, index) => (
        <TodoItem
          key={index}
          todoDate={item.todoDate}
          todoName={item.todoName}
        />
      ))}
    </div>
  );
};

export default TodoItems;
