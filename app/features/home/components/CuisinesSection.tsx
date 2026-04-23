import List from '@/app/components/shared/data-display/list/List'
import React from 'react'
import cuisines from '../constants/cuisines'

const CuisinesSection = () => {
  return (
     <div className='w-full'>
       <List type="cuisine" headerText="Cuisines" data={cuisines} />
     </div>
  )
}

export default CuisinesSection