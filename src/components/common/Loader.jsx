const Loader = ({ message = "Loading..." }) => {
  return (
    <div className="loading-container">
      <div className="loading">{message}</div>
    </div>
  );
};

export default Loader;
