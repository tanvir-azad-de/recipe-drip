import React from 'react'
import { RegularText } from '../../../components/ui/Texts'
import { TableRowKeyValuePair } from '@/app/components/shared/data-display/table/TableRowKeyValuePair';

interface DietSectionProps{
  dairyFree: boolean;
  glutenFree: boolean;
  vegan: boolean; 
  vegetarian: boolean;
}
function DietSection({dairyFree, glutenFree, vegan, vegetarian}:DietSectionProps) {
  return (
    <div className='w-full xl:w-[35%] rounded-2xl bg-primary-light px-5 py-5 xl:self-start gap-y-2'>
            <RegularText className='mb-2'>Is this recipe...</RegularText>
              <TableRowKeyValuePair attribute="Dairy-free?" value={dairyFree} />
              <TableRowKeyValuePair attribute="Gluten-free?" value={glutenFree} />
              <TableRowKeyValuePair attribute="Vegan?" value={vegan} />
              <TableRowKeyValuePair attribute="Vegetarian?" value={vegetarian} />
          </div>
  )
}

export default DietSection