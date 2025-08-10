import React from "react";

function Announcement() {
  return (
    <div className="bg-white p-4 rounded-md">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Announcements</h1>
        <span className="text-xs text-gray-400">View All</span>
      </div>
      <div className="flex flex-col gap-4 mt-4">
        <div className="bg-lamaSkyLight rounded-md p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-medium">lorem ipsum dolor site</h2>
            <span className="text-xs text-gray-400 bg-white rounded-md py-1 px-1">
              2025-01-01
            </span>
          </div>
          <p className="text-sm mt-2 text-grey-400">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Reprehenderit enim veniam, cum repudiandae sequi, quae, ex iusto
            dolorem quod beatae minima magnam! Voluptatibus quibusdam, expedita
            officiis magnam distinctio esse doloribus.
          </p>
        </div>
        <div className="bg-lamaYellowLight rounded-md p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-medium">lorem ipsum dolor site</h2>
            <span className="text-xs text-gray-400 bg-white rounded-md py-1 px-1">
              2025-01-01
            </span>
          </div>
          <p className="text-sm mt-2 text-grey-400">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Reprehenderit enim veniam, cum repudiandae sequi, quae, ex iusto
            dolorem quod beatae minima magnam! Voluptatibus quibusdam, expedita
            officiis magnam distinctio esse doloribus.
          </p>
        </div>
        <div className="bg-lamaPurpleLight rounded-md p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-medium">lorem ipsum dolor site</h2>
            <span className="text-xs text-gray-400 bg-white rounded-md py-1 px-1">
              2025-01-01
            </span>
          </div>
          <p className="text-sm mt-2 text-grey-400">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Reprehenderit enim veniam, cum repudiandae sequi, quae, ex iusto
            dolorem quod beatae minima magnam! Voluptatibus quibusdam, expedita
            officiis magnam distinctio esse doloribus.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Announcement;
