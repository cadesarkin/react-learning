let count = 0;

const Message = () => {
  count++;
  return <h1>Message Component Rendered {count} times</h1>;
};

export default Message;
