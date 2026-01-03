"use client";
export default function Home() {
  return (
    <div className="flex flex-col space-y-3 p-5">
      <div className="card">
        <h1 className="heading-1">Header 1</h1>
        <p>paragraph</p>
        <button className="btn-primary">button primary</button>
        <button className="btn-secondary">button secondary</button>
        <button className="btn-danger">button danger</button>
      </div>
      <form>
        <input type="text" placeholder="input 1" />
      </form>
    </div>
  );
}
