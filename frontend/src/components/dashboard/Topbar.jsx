function Topbar() {

  return (
    <div className="bg-white shadow-md p-5 flex justify-between items-center">

      <h1 className="text-2xl font-bold">
        Dashboard
      </h1>

      <div className="flex items-center gap-4">

        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="rounded-full"
        />

      </div>

    </div>
  );
}

export default Topbar;