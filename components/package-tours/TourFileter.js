import React from 'react'
import CustomizedSlider from '../UI/CustomizedSlider'
import CheckboxesGroup from '../UI/CustomizedCheckedBox'
import DayDuration from '../UI/DayDuration'
import AirLineCheckedBox from '../UI/AirLineCheckedBox'

const TourFileter = () => {
    return (
        <div className='bg-gray-100  border rounded-md '>
            <div className='w-full bg-orange-500 p-2 text-center text-gray-50 rounded-t-md '>ตัวกรอง</div>
            <div className='p-2 '>
                <div>ช่วงราคา</div>
                <br />
                <CustomizedSlider />
                <div>ช่วงวันเดินทาง</div>
                <br />
                <div>ช่วงเดือน</div>
                <CheckboxesGroup />
                <div>จำนวนวัน</div>
                <DayDuration />
                <div>สายการบิน</div>
                <AirLineCheckedBox />
            </div>

        </div>
    )
}

export default TourFileter