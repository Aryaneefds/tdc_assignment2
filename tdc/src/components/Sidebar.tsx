import { Link } from "react-router-dom";

export default function Sidebar(){

  return (

    <div
      className="
        w-64
        min-h-screen
        bg-slate-900
        text-white
        p-6
      "
    >

      <h1
        className="
          text-2xl
          font-bold
          mb-8
        "
      >
        TDC
      </h1>

      <div
        className="
          flex
          flex-col
          gap-4
        "
      >

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/">
          Clients
        </Link>

        <Link to="/matches">
          Sent Matches
        </Link>

      </div>

      <div
        className="
          absolute
          bottom-8
        "
      >
        Matchmaker
        <br />
        Aryan
      </div>

    </div>
  );
}