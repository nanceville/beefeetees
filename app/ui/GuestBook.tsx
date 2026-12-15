export function GuestBook({}: {}) {
  return (
    <div className="flex flex-col  basis-full">
      <h3>Guestbook</h3>
      <iframe
        className="border guestbook"
        src="https://beefeetees.atabook.org/"
        width="500"
        height="500"
      ></iframe>
    </div>
  );
}
