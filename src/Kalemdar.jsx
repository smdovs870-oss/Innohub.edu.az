import React, { useState, useEffect } from "react";

// pin rəngləri mapping
const pinColors = {
    seminar: "#FFD700",
    film: "#32CD32",
    danisig: "#FF4500"
};

export default function MiniCalendar({ adminPanelData }) {
    const [events, setEvents] = useState([]);
    const [mission, setMission] = useState("");
    const [vision, setVision] = useState("");
    const [values, setValues] = useState("");

    // bekendend  admin
    useEffect(() => {
        if (adminPanelData) {
            setEvents(adminPanelData.events || []);
            setMission(adminPanelData.mission || "");
            setVision(adminPanelData.vision || "");
            setValues(adminPanelData.values || "");
        }
    }, [adminPanelData]);

    const calendarDays = [
        [1, 2, 3, 4, 5, 6, 7],
        [8, 9, 10, 11, 12, 13, 14],
        [15, 16, 17, 18, 19, 20, 21],
        [22, 23, 24, 25, 26, 27, 28],
        [29, 30, 1, 2, 3, 4, 5]
    ];

    const getPin = (day) => {
        const e = events.find(ev => ev.day === day);
        return e ? pinColors[e.type] : null;
    };

    return (
        <div className="w-full flex flex-col items-center font-[Montserrat] text-[#1E1E1E] px-4 md:px-0">

            {/* Legend & Calendar */}
            <div className="w-full max-w-[1100px] flex flex-col md:flex-row justify-between items-start py-10 gap-8">
                <div>
                    <h2 className="text-xl font-bold mb-4">Mini calendar</h2>
                    <ul className="space-y-2 text-[16px] md:text-[17px]">
                        {Object.entries(pinColors).map(([type, color]) => (
                            <li key={type} className="flex items-center gap-2">
                                <span className="w-3 h-3 inline-block rotate-45" style={{ backgroundColor: color }}></span>
                                {type === "danisig" ? "Danışıq klubu" : type === "film" ? "Film klubu" : "Seminar"}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="text-center w-full overflow-x-auto">
                    <h2 className="text-2xl font-semibold mb-4">Sentyabr 2025</h2>
                    <table className="min-w-[600px] md:min-w-full text-[16px] md:text-[17px] font-medium border-separate border-spacing-2">
                        <thead>
                            <tr className="text-[#8A8A8A]">
                                {["B.e", "Ç.a", "Ç.", "C.a", "C", "Ş.", "B"].map(day => <th key={day} className="px-2 py-1">{day}</th>)}
                            </tr>
                        </thead>
                        <tbody className="text-[16px] md:text-[18px]">
                            {calendarDays.map((week, i) => (
                                <tr key={i}>
                                    {week.map((day, j) => (
                                        <td key={j} className={`p-2 relative ${day && (day % 7 === 0 || day % 7 === 6) ? "text-red-500" : ""} ${!day ? "text-[#8A8A8A]" : ""}`}>
                                            {day || ""}
                                            {day && getPin(day) && (
                                                <span
                                                    className="absolute top-1 right-1 text-[18px] md:text-[20px] transition-transform duration-200 hover:scale-125"
                                                    style={{ color: getPin(day) }}
                                                >
                                                    📌
                                                </span>
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Biz Kimik */}
            <div className="w-full max-w-[1100px] mt-10">
                <div className="flex items-center gap-2 mb-6">
                    <span className="text-3xl">🤷‍♂️</span>
                    <h2 className="text-2xl font-bold">Biz Kimik?</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {[
                        { placeholder: "Missiya", value: mission, setter: setMission },
                        { placeholder: "Vizyon", value: vision, setter: setVision },
                        { placeholder: "Dəyərlər", value: values, setter: setValues }
                    ].map((item, i) => (
                        <textarea
                            key={i}
                            className="bg-[#EAF8FF] h-[170px] rounded-3xl p-4 text-xl font-semibold resize-none"
                            placeholder={item.placeholder}
                            value={item.value}
                            onChange={e => item.setter(e.target.value)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
