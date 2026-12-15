export function GuestBook({}: {}) {
  return (
    <div className="flex flex-col  basis-full">
      <h3>Guestbook</h3>
      <iframe
        className="border lg:w-180 w-90"
        src="https://beefeetees.atabook.org/"
        width="500"
        height="500"
      ></iframe>
    </div>
  );
}
