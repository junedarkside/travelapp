import GrideImage from '@/components/ImageGride/GrideImage'
import FrontPackage from '@/components/package-tours/FrontPackage'
import Image from 'next/image'
import React from 'react'
import imgTour from '../../public/imgTour.png'
// import toursData from '@/components/tour-data/data'
import { Rating } from '@mui/material'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import NearMeOutlinedIcon from '@mui/icons-material/NearMeOutlined';
import TravelDateGrid from '@/components/tourData/TravelDateGrid';
import TourFileter from '@/components/package-tours/TourFileter';
import axios from 'axios';
import { formatNumber } from '@/components/utils/currency'

async function getToursData() {
  try {
    const { data } = await axios.get('http://localhost:8000/tours/');
    console.log(data)
    return data;
  } catch (error) {
    console.error("Error fetching tours data:", error);
    return [];
  }
}

const page = async () => {

  const toursData = await getToursData();
  const tourDataResults=toursData.results;
  const tourCount =toursData.count
  return (
    <main>
      <div className='max-w-[1200px] mx-auto p-2 flex flex-row justify-between items-center'>
        <div className="w-1/2 lg:min-w-[250px]">
          <Image
            src={imgTour}
            alt='ทัวร์ต่างประเทศ'
          />
        </div>
        <div className=' w-full text-gray-800'>
          <h2 className='text-2xl font-semibold '>ทัวร์ต่างประเทศ</h2>
          <span>{`ค้นพบจำนวน ${tourCount} ทัวร์`}</span>
        </div>

      </div>
      <div className='max-w-[1200px] mx-auto p-2 flex flex-row justify-between items-center text-gray-600 text-sm'>
        FammyTravel.com ขอเสนอแพ็กเกจทัวร์ที่หลากหลาย ครอบคลุมทั้ง ทัวร์ต่างประเทศ และ ท่องเที่ยวทั่วโลก ที่พร้อมตอบโจทย์ทุกความต้องการของคุณ ไม่ว่าคุณจะเดินทางแบบ ส่วนตัว กับ เพื่อนสนิท ครอบครัว หรือ คนพิเศษ คุณสามารถเลือกแผนการเดินทางที่ตอบโจทย์ได้ทุกวัน ที่เราคัดสรรมาอย่างดีในหลากหลายระดับราคา
        FammyTravel พร้อมให้บริการเพื่อทำให้ทุกการเดินทางของคุณ ง่ายดาย ยืดหยุ่น และ ตอบโจทย์ไลฟ์สไตล์ของคุณ
      </div>
      <div className='max-w-[1200px] mx-auto p-2 flex flex-row justify-between items-start gap-2'>
        <nav className='w-1/3  py-2 flex-grow hidden  lg:flex lg:flex-col lg:gap-2'>
          <TourFileter />
        </nav>
        <section className='w-full rounded-lg lg:p-2 text-gray-800 flex flex-col gap-2'>
          {tourDataResults.map((item, index) => (
            <div key={index} className='rounded-md border border-gray-200 flex flex-col gap-1' >
              {console.log(item)}
              <div className='flex flex-col lg:flex-row justify-between items-center gap-2 '>
                <div className="w-full lg:w-1/3 relative ">
                  <Image
                    src={item.image}
                    alt="ทัวร์ต่างประเทศ"
                    layout="responsive"
                    width={500}
                    height={300}
                    className="object-cover rounded-t-md lg:rounded-tl-md "
                  />
                </div>
                <div className='w-full lg:w-2/3 flex flex-col gap-1 px-1'>
                  <div className='flex flex-col lg:flex-row lg:justify-between lg:items-start gap-1'>
                    <h3 className='text-base font-semibold'>{item.name}</h3>
                    <div className='lg:min-w-[100px]  flex flex-row justify-start items-baseline gap-2 lg:flex-col lg:text-right lg:items-end lg:gap-0'>
                      <div className='text-xs font-bold bg-orange-500 text-white px-2 py-2 rounded-md'>ราคาเริ่มต้น</div>
                      <div className=' font-semibold'>{formatNumber(item.price)}</div>
                    </div>
                  </div>
                  <div className='w-full flex flex-row justify-between items-start gap-2 text-xs'>
                    <span className='text-center'>
                      <div className='font-semibold'>ประเภท</div>
                      <div className='text-orange-500'>ทัวร์ต่างประเทศ</div>
                      {/* <div className='text-orange-500'>{item.tourAttributes.type}</div> */}
                    </span>
                    <span className='text-center'>
                      <div className='font-semibold'>จำนวนวัน</div>
                      <div>{item.duration}</div>
                    </span>
                    <span className='text-center'>
                      <div className='font-semibold'>
                        โรงแรม
                      </div>
                      <div>
                        <Rating name="read-only" value={item.hotel_stars} readOnly size='small' />
                      </div>
                    </span>
                    <span className='text-center'>
                      <div className='font-semibold'>
                        สายการบิน
                      </div>
                      <div className='flex justify-center items-center'>
                        <Image
                          width={40}
                          height={40}
                          src={item.airline.logo}
                          alt={item.airline.name}
                          className="object-cover "
                        />
                      </div>
                    </span>
                  </div>



                  <div className='flex flex-row gap-2 justify-start items-start'>
                    {item.countries.map((i,idx)=>(
                      <span key={idx} className='px-2 py-1 text-xs font-medium border-gray-400 border rounded-md'>{i.name}</span>
                    ))}
                    <span className='px-2 py-1 text-xs font-medium'>รหัสทัวร์: {item.slug}</span>
                  </div>
                </div>
              </div>
              <div className=' text-gray-600 text-sm flex flex-row justify-normal items-start '>
                <LocationOnOutlinedIcon />
                <div className='font-semibold pr-2 text-gray-800 min-w-[50px] '>เที่ยว: </div>
                <div className=' flex flex-row flex-wrap'>
                  {item.locations.map((location, index) => (
                    <div key={index} className="flex flex-row ">
                      <div className=" whitespace-nowrap">{location.name}</div>
                      {index < item.locations.length - 1 && <div className="mx-1 ">•</div>}
                    </div>
                  ))}
                </div>
              </div>
              <div className=' text-gray-600 text-sm flex flex-row justify-normal items-start'>
                <div className='flex flex-row justify-start items-center'>
                  <NearMeOutlinedIcon />
                  <span className='font-semibold pr-2 text-gray-800 min-w-[50px]'>ไฮไลท์:</span>
                </div>
                <span>{item.highlight}</span>
              </div>
              <div className=' text-gray-600 text-sm flex flex-row justify-normal items-start'>
                <TravelDateGrid
                  travelDates={item.travel_dates}
                />
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  )
}

export default page