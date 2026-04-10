 function Button({ text, func }) {
  // console.log(obj);
  console.log(text, func);
  return <button onClick={func}>{text}</button>;
}

export default Button;