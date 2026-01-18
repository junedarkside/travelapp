import React from "react";
import { format } from "date-fns";
import { th } from "date-fns/locale";

const shortThaiMonths = {
    มกราคม: "ม.ค.",
    กุมภาพันธ์: "ก.พ.",
    มีนาคม: "มี.ค.",
    เมษายน: "เม.ย.",
    พฤษภาคม: "พ.ค.",
    มิถุนายน: "มิ.ย.",
    กรกฎาคม: "ก.ค.",
    สิงหาคม: "ส.ค.",
    กันยายน: "ก.ย.",
    ตุลาคม: "ต.ค.",
    พฤศจิกายน: "พ.ย.",
    ธันวาคม: "ธ.ค."
};

const TravelDateGrid = ({ travelDates }) => {
    console.log(JSON.stringify(travelDates));

    const groupedDates = travelDates?.reduce((acc, { date_start, date_end, availability }) => {
        const startDate = new Date(date_start);
        const endDate = new Date(date_end);

        const dayStart = String(startDate.getDate()).padStart(2, "0");
        const dayEnd = String(endDate.getDate()).padStart(2, "0");


        // Convert full month name to short format
        const fullMonth = format(startDate, "MMMM", { locale: th });
        const shortMonth = shortThaiMonths[fullMonth];

        // Convert to Thai Buddhist year (68 instead of 2025)
        const buddhistYear = (startDate.getFullYear() + 543) % 100;

        const monthYear = `${shortMonth} ${buddhistYear}`;

        if (!acc[monthYear]) {
            acc[monthYear] = [];
        }
        const isAvailable = availability > 0;

        acc[monthYear].push({
            dateRange: `${dayStart}-${dayEnd}`,
            isAvailable
        });

        return acc;
    }, {});

    console.log(groupedDates);

    return (
        <div className="w-full px-2">
            <h4 className="font-semibold text-gray-800">กำหนดการเดินทาง:</h4>
            {Object.entries(groupedDates).map(([monthYear, dates]) => (
                <div key={monthYear} className="mb-1 text-xs">
                    <div className="flex items-center space-x-2">
                        <div className="bg-orange-500 text-white px-3 py-2 rounded-md min-w-[76px] text-center">
                            {monthYear}
                        </div>

                        <div className="flex flex-wrap items-center">
                            {dates.map((range, idx) => (
                                <div
                                    key={idx}
                                    className="text-gray-800 min-w-[65px] text-center flex items-center justify-center h-8 border-r border-gray-300 last:border-r-0"
                                >
                                    {range.isAvailable ? (
                                        <div className="text-center text-xs flex items-center justify-center h-full">
                                            {range.dateRange}
                                        </div>
                                    ) : (
                                        <div className="text-xs flex flex-col items-center justify-center h-full">
                                            <div className="text-red-600">เต็ม</div>
                                            <div className="text-gray-400">{range.dateRange}</div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TravelDateGrid;
