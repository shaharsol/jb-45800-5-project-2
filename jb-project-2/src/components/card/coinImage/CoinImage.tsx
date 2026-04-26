interface PropsImage {
  imageUrl: string;
}
function CoinImage({ imageUrl }: PropsImage) {
  return (
    <div style={{ width: "5rem" }} className="mx-3 mb-3">
      {" "}
      <img className="img-fluid" src={imageUrl} alt="" />
    </div>
  );
}

export default CoinImage;
