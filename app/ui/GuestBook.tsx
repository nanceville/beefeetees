export function GuestBook({}: {}) {
  return (
    <div className="flex flex-col  basis-full">
      <h1>Comments:</h1>
      <iframe
        src="https://beefeetees.atabook.org/"
        width="100%"
        height="700"
      ></iframe>
      <div className="flex flex-col w-200">
        <div className="p-3 border">
          {" "}
          <p className="mb-3">smooth tunes to listen too!</p>
          <p className="">Stacy 10:23pm 10/02/1996</p>
        </div>
        <div className="p-3 border">
          {" "}
          <p className="mb-3">smooth tunes to listen too!</p>
          <p className="">Stacy 10:23pm 10/02/1996</p>
        </div>
        <div className="p-3 border">
          {" "}
          <p className="mb-3">smooth tunes to listen too!</p>
          <p className="">Stacy 10:23pm 10/02/1996</p>
        </div>
        <div className="p-3 border">
          {" "}
          <p className="mb-3">smooth tunes to listen too!</p>
          <p className="">Stacy 10:23pm 10/02/1996</p>
        </div>
        <div className="p-3 border">
          {" "}
          <p className="mb-3">smooth tunes to listen too!</p>
          <p className="">Stacy 10:23pm 10/02/1996</p>
        </div>
      </div>
    </div>
  );
}
