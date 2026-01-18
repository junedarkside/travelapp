const toursData = [
    {
        id: 1,
        wholesale: "AA",
        slug:"FMT0001",
        name: "Grand France Paris - ทัวร์แกรนด์ฝรั่งเศส ปารีส ล่องเรือแม่น้ำแซน ชมหอไอเฟล",
        description: "ประตูชัยฝรั่งเศส - ถนน ฌ็องเซลิเซ่ - จัตุรัสคองคอร์ด - หอไอเฟล - ล่องเรือแม่น้ำแซน โดย บาโต มูช (รวมล่องเรือ) - มหาวิหารนอเทรอดาม - พิพิธภัณฑ์ลูฟร์(ด้านนอก) - เล เดอ ปราโต้ - ห้าง Benlux Louvre duty free - ห้างแกลเลอรี่ ลาฟาแยตต์",
        highlight: "ชมหอไอเฟล ล่องเรือแม่น้ำชมวิวปารีสสองฝั่งแม่น้ำแซน ชมประตูชัยอันยิ่งใหญ่ เยือนพระราชวังแวร์ซายส์ อลังการด้วยสถาปัตยกรรมและสวนอันกว้างใหญ่",
        price: 350.0,
        image:'https://www.travelzeed.com/images/tour/59335804-11-2024-14-33-59-id-2181--tour.webp',
        tourAttributes: {
            duration: "6 วัน 3 คืน",
            countries: [
                {
                    country: "ฝรั่งเศส",
                    countryCode: "FR"
                }
            ],
            type: "โปรแกรมทัวร์",
            airline: {
                name: "Emirates",
                logo: "https://www.travelzeed.com/images/airlines/EMIRATES%20(EK)-80x30-18-11-2024-14-50-38.webp",
              },
            hotelStars: "4"
        },
        locations: [
            "ประตูชัยฝรั่งเศส",
            "ถนน ฌ็องเซลิเซ่",
            "หอไอเฟล",
            "พิพิธภัณฑ์ลูฟร์(ด้านนอก)"
        ],
        travelDates: [
            { id: "1", date: "16 ก.พ. 68 - 21 ก.พ. 68", rate: "49,888", availability: 20 },
            { id: "2", date: "16 มี.ค. 68 - 21 มี.ค. 68", rate: "49,888", availability: 20 },
            { id: "3", date: "1 เม.ย. 68 - 6 เม.ย. 68", rate: "52,888", availability: 18 },
            { id: "4", date: "15 เม.ย. 68 - 20 เม.ย. 68", rate: "53,888", availability: 15 },
            { id: "5", date: "25 เม.ย. 68 - 30 เม.ย. 68", rate: "53,888", availability: 15 }
        ]
    },
    {
        id: 2,
        wholesale: "BB",
        slug:"FMT0002",
        name: "Switzerland Delight - ทัวร์สวิสเซอร์แลนด์ สัมผัสเทือกเขาแอลป์",
        description: "กรุงเบิร์น - ทะเลสาบเจนีวา - เมืองลูเซิร์น - สะพานชาเปล - ทะเลสาบซูริค - ชมยอดเขาจุงเฟรา",
        highlight: "ขึ้นกระเช้าสู่ยอดเขาจุงเฟรา เพลิดเพลินกับทัศนียภาพงดงาม สัมผัสทะเลสาบและเมืองเก่า",
        price: 420.0,
        image:"https://www.travelzeed.com/images/tour/86449112-01-2025-15-35-11-id-2220--tour.webp",
        tourAttributes: {
            duration: "6 วัน 3 คืน",
            countries: [
                {
                    country: "สวิตเซอร์แลนด์",
                    countryCode: "CH"
                }
            ],
            type: "โปรแกรมทัวร์",
            airline: {
                name: "Thai Airways",
                logo: "https://www.travelzeed.com/images/airlines/Thai%20Lion%20Air%20(SL)-80x30-18-11-2024-14-15-43.webp",
              },
            hotelStars: "5"
        },
        locations: ["กรุงเบิร์น", "ทะเลสาบเจนีวา", "เมืองลูเซิร์น", "ยอดเขาจุงเฟรา"],
        travelDates: [
            { id: "1", date: "5 เม.ย. 68 - 9 เม.ย. 68", rate: "59,888", availability: 15 },
            { id: "2", date: "20 เม.ย. 68 - 24 เม.ย. 68", rate: "59,888", availability: 10 },
            { id: "3", date: "10 พ.ค. 68 - 14 พ.ค. 68", rate: "61,888", availability: 12 },
            { id: "4", date: "25 พ.ค. 68 - 29 พ.ค. 68", rate: "62,888", availability: 8 }
        ]
    },
    {
        id: 3,
        wholesale: "CC",
        slug:"FMT0003",
        name: "Japan Sakura Season - ทัวร์ญี่ปุ่น ชมดอกซากุระ",
        description: "กรุงโตเกียว - ย่านชินจูกุ - ภูเขาไฟฟูจิ - หมู่บ้านโอชิโนะฮัคไค - วัดอาซากุสะ - ปราสาทโอซาก้า",
        highlight: "ชมความงามของดอกซากุระที่บานสะพรั่ง สัมผัสวัฒนธรรมญี่ปุ่นแท้",
        price: 310.0,
        image:"https://www.travelzeed.com/images/tour/49069204-07-2022-16-17-56-id-3344--tour.jpg",
        tourAttributes: {
            duration: "6 วัน 3 คืน",
            countries: [
                {
                    country: "ญี่ปุ่น",
                    countryCode: "JP"
                }
            ],
            type: "โปรแกรมทัวร์",
            // airline: "ANA",
            airline: {
                name: "ANA",
                logo: "https://www.travelzeed.com/images/airlines/AIR%20ASIA%20(XJ)-80x30-18-11-2024-14-02-28.webp",
              },
            hotelStars: "4"
        },
        locations: ["กรุงโตเกียว", "ภูเขาไฟฟูจิ", "หมู่บ้านโอชิโนะฮัคไค", "วัดอาซากุสะ"],
        travelDates: [
            { id: "1", date: "1 มี.ค. 68 - 5 มี.ค. 68", rate: "44,888", availability: 25 },
            { id: "2", date: "15 มี.ค. 68 - 19 มี.ค. 68", rate: "44,888", availability: 18 },
            { id: "1", date: "5 เม.ย. 68 - 9 เม.ย. 68", rate: "59,888", availability: 15 },
            { id: "2", date: "20 เม.ย. 68 - 24 เม.ย. 68", rate: "59,888", availability: 10 },
            { id: "3", date: "10 พ.ค. 68 - 14 พ.ค. 68", rate: "61,888", availability: 12 },
            { id: "4", date: "25 พ.ค. 68 - 29 พ.ค. 68", rate: "62,888", availability: 8 }
        ]
    },
    {
        id: 4,
        wholesale: "DD",
        slug:"FMT0004",
        name: "Australia Adventure - ทัวร์ออสเตรเลีย สำรวจซิดนีย์และเมลเบิร์น",
        description: "ซิดนีย์ - โรงละครโอเปร่าเฮาส์ - สะพานฮาร์เบอร์ - หาดบอนได - เมลเบิร์น - Great Ocean Road",
        highlight: "เยือนโรงละครโอเปร่าเฮาส์ ชมทิวทัศน์งดงามที่ Great Ocean Road",
        price: 480.0,
        image:"https://www.travelzeed.com/images/tour/32517006-09-2024-11-36-05-id-4068--tour.webp",
        tourAttributes: {
            duration: "10 วัน 8 คืน",
            countries: [
                {
                    country: "ออสเตรเลีย",
                    countryCode: "AU"
                }
            ],
            type: "โปรแกรมทัวร์",
            airline: {
                name: "Qantas",
                logo: "https://www.travelzeed.com/images/airlines/Qatar%20Airways%20(QR)-11-11-2024-12-17-31.webp",
              },
            hotelStars: "5"
        },
        locations: ["ซิดนีย์", "สะพานฮาร์เบอร์", "Great Ocean Road", "เมลเบิร์น"],
        travelDates: [
            { id: "1", date: "16 ก.พ. 68 - 21 ก.พ. 68", rate: "49,888", availability: 20 },
            { id: "2", date: "16 มี.ค. 68 - 21 มี.ค. 68", rate: "49,888", availability: 20 },
            { id: "3", date: "1 เม.ย. 68 - 6 เม.ย. 68", rate: "52,888", availability: 18 },
            { id: "4", date: "15 เม.ย. 68 - 20 เม.ย. 68", rate: "53,888", availability: 15 },
            { id: "1", date: "10 พ.ค. 68 - 15 พ.ค. 68", rate: "64,888", availability: 12 },
            { id: "2", date: "25 พ.ค. 68 - 30 พ.ค. 68", rate: "64,888", availability: 8 }
        ]
    },
    {
        id: 5,
        wholesale: "EE",
        slug:"FMT0005",
        name: "Italy Classic Tour - ทัวร์อิตาลี ดื่มด่ำกับศิลปะและประวัติศาสตร์",
        description: "กรุงโรม - โคลอสเซียม - นครวาติกัน - หอเอนปิซา - เวนิส - มิลาน",
        highlight: "ชมหอเอนปิซาและเมืองเวนิส สัมผัสประวัติศาสตร์โคลอสเซียม",
        price: 390.0,
        image:"https://www.travelzeed.com/images/tour/80139520-06-2024-12-08-09-id-2711--tour.webp",
        tourAttributes: {
            duration: "7 วัน 4 คืน",
            countries: [
                {
                    country: "อิตาลี",
                    countryCode: "IT"
                }
            ],
            type: "โปรแกรมทัวร์",
            airline: {
                name: "QanAlitaliatas",
                logo: "https://www.travelzeed.com/images/airlines/ETIHAD%20AIRWAYS%20(EY)-80x30-18-11-2024-14-51-38.webp",
              },
            hotelStars: "4"
        },
        locations: ["กรุงโรม", "โคลอสเซียม", "นครวาติกัน", "หอเอนปิซา", "เวนิส"],
        travelDates: [
            { id: "1", date: "5 เม.ย. 68 - 9 เม.ย. 68", rate: "59,888", availability: 0 },
            { id: "2", date: "20 เม.ย. 68 - 24 เม.ย. 68", rate: "59,888", availability: 10 },
            { id: "3", date: "10 พ.ค. 68 - 14 พ.ค. 68", rate: "61,888", availability: 12 },
            { id: "4", date: "25 พ.ค. 68 - 29 พ.ค. 68", rate: "62,888", availability: 8 },
            { id: "1", date: "1 มิ.ย. 68 - 7 มิ.ย. 68", rate: "69,888", availability: 30 },
            { id: "2", date: "15 มิ.ย. 68 - 21 มิ.ย. 68", rate: "69,888", availability: 28 }
        ]
    }
];

export default toursData;
