import React, { useState } from "react";
import Title from "../../components/Title";
import { roomsDummyData } from "../../assets/assets";

const ListRoom = () => {
  const [rooms, setRooms] = useState(() =>
    roomsDummyData.map((room) => ({ ...room, isAvailable: true })),
  );

  const toggleAvailability = (index) => {
    setRooms((prev) =>
      prev.map((room, i) =>
        i === index ? { ...room, isAvailable: !room.isAvailable } : room,
      ),
    );
  };

  return (
    <div>
      <Title
        align="left"
        font="outfit"
        title="Room Listings"
        subTitle="View, edit, or manage all listed rooms. Keep the information up-to-date to provide the best experience for users."
      />
      <p className="text-gray-500 mt-8">All Rooms</p>

      <div className="w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll mt-3">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-3 px-4 text-gray-800 font-medium">Name</th>
              <th className="py-3 px-4 text-gray-800 font-medium max-sm:hidden">
                Facility
              </th>
              <th className="py-3 px-4 text-gray-800 font-medium">
                Price / night
              </th>
              <th className="py-3 px-4 text-gray-800 font-medium text-center">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="text-sm">
            {rooms.map((item, index) => (
              <tr key={index}>
                <td className="py-3 px-4 text-gray-700 border-t border-gray-300">
                  {item.roomType}
                </td>

                <td className="py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden">
                  {item.amenities.join(", ")}
                </td>

                <td className="py-3 px-4 text-gray-700 border-t border-gray-300">
                  {item.pricePerNight}
                </td>

                <td className="py-3 px-4 border-t border-gray-300 text-center">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={item.isAvailable}
                    aria-label="Room availability"
                    onClick={() => toggleAvailability(index)}
                    style={{
                      display: "inline-flex",
                      justifyContent: item.isAvailable
                        ? "flex-end"
                        : "flex-start",
                      alignItems: "center",
                      width: 44,
                      height: 24,
                      padding: 2,
                      border: "none",
                      borderRadius: 999,
                      cursor: "pointer",
                      backgroundColor: item.isAvailable ? "#2563eb" : "#cbd5e1",
                    }}
                  >
                    <span
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        backgroundColor: "#fff",
                      }}
                    />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListRoom;
