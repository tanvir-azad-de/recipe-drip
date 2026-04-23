import Link from "next/link"
import { RegularText } from "@/app/components/ui/Texts"
import { Image } from "@/app/components/ui/Image"
import { Container } from "@/app/components/ui/Container"
import { DietType } from "@/app/types/domain/recipe/attributes"

interface GridItemProps {
  gridObj: DietType
}
const GridItemDiet: React.FC<GridItemProps> = ({ gridObj }) => {
  return (
    <Link href={`recipes/complexSearch?diet=${gridObj.dietName}`}>
      <Container className="group flex h-full flex-col items-center justify-center border border-transparent pb-0 hover:-translate-y-1 hover:border-brandColor-100 hover:shadow-card-hover">
        <div className="aspect-[5/4] w-full overflow-hidden bg-primary-light">
          <Image size="large" imageSrc={`/diets/${gridObj.imageId}.jpg`} alt={gridObj.dietName} className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div className="w-full p-4 text-center sm:p-5">
          <div className="mb-2 font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-brandColor">
            Diet guide
          </div>
          <RegularText className="text-lg font-bold text-primary group-hover:text-brandColor transition-colors">{gridObj.dietName}</RegularText>
        </div>
      </Container>
    </Link>
  )
}
export default GridItemDiet