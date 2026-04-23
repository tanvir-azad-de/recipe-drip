import Link from "next/link"

import { getRecipeImageSrc } from "@/app/utils/getImageSrc"
import { Recipe } from "@/app/types/domain/recipe/recipe"
import { Image } from "@/app/components/ui/Image"
import { RegularText } from "@/app/components/ui/Texts"
import { Container } from "@/app/components/ui/Container"

interface GridItemProps {
  gridObj: Recipe
}
const GridItemRecipe: React.FC<GridItemProps> = ({ gridObj }) => {
    const metadataItems = [
      gridObj.readyInMinutes ? `${gridObj.readyInMinutes} min` : null,
      gridObj.servings ? `${gridObj.servings} servings` : null,
      gridObj.aggregateLikes ? `${gridObj.aggregateLikes} likes` : null,
    ].filter(Boolean) as string[];

    return (
      <Link href={`/recipe/${gridObj.id}`}>
        <Container className="group flex h-full flex-col border border-transparent hover:-translate-y-1 hover:border-brandColor-100 hover:shadow-card-hover">
          <div className="aspect-[4/3] w-full overflow-hidden bg-primary-light flex-shrink-0">
            <Image size="medium" imageSrc={getRecipeImageSrc(gridObj.id, gridObj.imageType)} alt={gridObj.title} className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div className="flex flex-grow flex-col justify-between gap-3 p-4 sm:p-5">
            <div className="font-montserrat text-[11px] font-semibold uppercase tracking-[0.22em] text-brandColor">
              Trending pick
            </div>
            <RegularText className='line-clamp-2 text-lg font-medium leading-7 text-primary group-hover:text-brandColor transition-colors'>{gridObj.title}</RegularText>
            {metadataItems.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {metadataItems.slice(0, 3).map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-brandColor-100 px-2.5 py-1 font-montserrat text-[10px] font-semibold uppercase tracking-[0.12em] text-brandColor"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>
        </Container>
      </Link>
    )
}
export default GridItemRecipe