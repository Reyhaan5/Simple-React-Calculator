function Buttons(props) {
  return (
    <button
      type="button"
      className={`btn btn-${props.type}`}
      onClick={() => props.onClick(props.label)}
    >
      {props.label}
    </button>
  );
}

export default Buttons;