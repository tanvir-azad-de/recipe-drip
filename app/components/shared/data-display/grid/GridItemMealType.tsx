import Link from "next/link"
import { Container } from "@/app/components/ui/Container"
import { ImageIcon } from "@/app/components/ui/ImageIcon"
import { RegularText } from "@/app/components/ui/Texts"
import { MealType } from "@/app/types/domain/recipe/attributes"

interface GridItemProps {
  gridObj: MealType
}
const GridItemMealType: React.FC<GridItemProps> = ({ gridObj }) => {
    return (
      <Link href={`recipes/complexSearch?type=${gridObj.mealTypeName}`}>
        <Container className="group flex h-full min-h-[116px] flex-row items-center justify-start gap-4 border border-transparent p-4 hover:-translate-y-1 hover:border-brandColor-100 hover:shadow-card-hover sm:p-5">
          <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-primary-light">
            <ImageIcon iconSrc={`/mealTypes/${gridObj.imageId}.png`} />
          </div>
          <div>
            <div className="mb-1 font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-brandColor">
              Meal type
            </div>
            <RegularText className="line-clamp-2 text-lg font-bold text-primary group-hover:text-brandColor transition-colors">{gridObj.mealTypeName}</RegularText>
          </div>
        </Container>
      </Link>
    )
}
export default GridItemMealType