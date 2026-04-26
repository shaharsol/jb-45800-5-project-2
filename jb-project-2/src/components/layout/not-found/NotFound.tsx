import NetworkError from "../../network-error/NetworkError";

function NotFound() {
  return (
    <div className="NotFound vh-100 d-flex align-items-center">
      <NetworkError header="404" text="will problem with  this page" />
    </div>
  );
}

export default NotFound;
